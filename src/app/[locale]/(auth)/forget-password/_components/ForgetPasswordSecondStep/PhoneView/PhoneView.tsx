import React, { useState } from "react";
import { Form, Divider, Statistic } from "antd";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomOTP from "@/app/_components/core/antdComponents/customOtp/CustomOtp";
import { IconClockCountdown, IconTelegram } from "@/app/_components/core/icons/icons";
import useAlert from "@/hooks/useAlert/useAlert";
import BackToLogin from "@/app/_components/pageComponents/_shared/BackToLogin/BackToLogin";
import { useValidateOtpMobileUpdate } from "../_api/forgetPasswordSecondStep";
import { useForgetPasswordMobileAccount } from "../../../_shared/_api/userAccount";
import { OTP_EXPIRATION_TIME } from "@/configs/global";
import { ForgetPasswordStep } from "../../../_types/forgetPassword";
import { useForgetPasswordManagerContext } from "../../../_state/useForgetPasswordManagerContext";

const PhoneView = ({ setStep }: { setStep: ForgetPasswordStep }) => {
  const t = useTranslations();
  const [form] = Form.useForm<{ phoneOtp: string }>();
  const { message } = useAlert();
  const [isContinueButtonEnabled, setIsContinueButtonEnabled] = useState(false);
  const [isEditDisabled, setIsEditDisabled] = useState(true);
  const [deadline, setDeadline] = useState(Date.now() + OTP_EXPIRATION_TIME);

  const { state, addOtpCode } = useForgetPasswordManagerContext();
  const mobileNumber = state.telegramNumber;
  const countryCode = state.countryCode;
  const regionMobileNumberId = state.regionMobileNumberId;

  // OTP Validation
  const { submit, isPending } = useValidateOtpMobileUpdate({
    onError,
    onSuccess: () => {
      const phoneOtp = form.getFieldValue("phoneOtp");
      addOtpCode({ otpCode: phoneOtp });
      setStep(3);
    },
  });

  // Resend OTP
  const { submit: resendOtp, isPending: isResendLoading } =
    useForgetPasswordMobileAccount({
      onError,
      onSuccess: () => {
        setIsEditDisabled(true);
        setDeadline(Date.now() + OTP_EXPIRATION_TIME);
        message.info(t("code_resent_successfully"));
      },
    });

  function onError(error: any) {
    message.error(error?.message || t("something_went_wrong"));
  }

  const onResendCodeHandler = () => {
    if (!mobileNumber) return;
    resendOtp({
      mobileNumber,
      regionMobileNumberId,
    });
  };

  const onPhoneSubmit = async () => {
    if (!mobileNumber) return;
    const values = await form.validateFields();
    submit({ otpCode: values.phoneOtp });
  };

  const { Countdown } = Statistic;

  return (
    <Form form={form}>
      <section className="flex flex-col gap-3">
        <h3 className="text-text-50 font-bold text-3xl text-center">
          {t("password_reset")}
        </h3>
        <h5 className="text-info-500 font-bold text-xl text-center">
          {t("we_send_a_code_to_your_telegram")}
        </h5>

        <aside className="flex gap-3 items-center justify-center">
          <IconTelegram
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="var(--text-50)"
            stroke="0"
          />
          <Divider type="vertical" className="!border-s-text-50" />
          <p className="text-text-100 text-sm">
            {countryCode}
            {mobileNumber}
          </p>
          <a target="_blank" href="https://t.me/DaneshjouyarBot">
            <CustomButton iconPosition="end" type="link">
              {t("open_telegram_bot")}
            </CustomButton>
          </a>
        </aside>

        <CustomOTP
          name="phoneOtp"
          length={4}
          className="text-primary-100"
          inputMode="tel"
          style={{ direction: "ltr" }}
          onInput={(value) => setIsContinueButtonEnabled(value?.length === 4)}
        />

        <p className="flex justify-between">
          <span className="flex items-center gap-2">
            <IconClockCountdown width="24" height="24" viewBox="0 0 24 24" />
            <Countdown
              value={deadline}
              onFinish={() => {
                setIsEditDisabled(false);
                message.info(t("resend_code_alert"), 4);
              }}
            />
          </span>
          <span>
            <CustomButton
              type="link"
              disabled={isEditDisabled || !mobileNumber}
              onClick={onResendCodeHandler}
              loading={isResendLoading}
            >
              {t("resend_code")}
            </CustomButton>
          </span>
        </p>

        <CustomButton
          type="primary"
          className="mt-8"
          iconPosition="end"
          onClick={onPhoneSubmit}
          loading={isPending}
          disabled={!isContinueButtonEnabled}
        >
          {t("continue")}
        </CustomButton>

        <BackToLogin />
      </section>
    </Form>
  );
};

export default PhoneView;
