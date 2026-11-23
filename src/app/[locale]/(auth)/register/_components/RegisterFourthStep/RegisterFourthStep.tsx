import React, { useState } from "react";
import { SetStep } from "../../types/register.types";
import { CountdownProps, Divider, Form, Statistic } from "antd";
import { useTranslations } from "next-intl";
import useAlert from "@/hooks/useAlert/useAlert";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import {
  IconClockCountdown,
  IconTelegram,
  IconWhatsapp,
} from "@/app/_components/core/icons/icons";
import CustomOTP from "@/app/_components/core/antdComponents/customOtp/CustomOtp";
import { useRegisterManagerContext } from "../../_state/userRegisterManagerContext";
import { useNewSignUpFourthStep } from "./_api/registerFourthStep";
import { NetworkError } from "@/types/network-error.interface";
import { OTP_EXPIRATION_TIME } from "@/configs/global";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";
import { useSignUpNewThirdStep } from "../RegisterThirdStep/_api/registerThirdStep";
import { SEND_OTP_LOCATION } from "../RegisterThirdStep/RegisterThirdStep";

const RegisterFourthStep = ({ setStep }: SetStep) => {
  const { Countdown } = Statistic;

  const t = useTranslations("");

  const { message } = useAlert();

  const [isContinueButtonEnabled, setIsContinueButtonEnabled] = useState(false);
  const [isEditDisabled, setIsEditDisabled] = useState(true);
  const [deadline, setDeadline] = useState(Date.now() + OTP_EXPIRATION_TIME);

  const [form] = Form.useForm<{ phoneOtp: string }>();

  const { state, addTelegramCode, addOtpPlatform } = useRegisterManagerContext();

  const { isPending: isResendLoading, submit: resendSubmit } = useSignUpNewThirdStep({
    onError,
    onSuccess: onResendSuccess,
  });

  const { isPending, submit } = useNewSignUpFourthStep({
    onSuccess: onSuccess,
    onError: onError,
  });

  //
  const onCountDownFinish: CountdownProps["onFinish"] = () => {
    setIsEditDisabled(false);
    message.info(t("resend_code_alert"), 4);
    // setDeadline(Date.now() + 1000 * 4);
  };

  // onSuccess
  function onSuccess(response: { token: string }) {
    const phoneOtp = form.getFieldValue("phoneOtp");

    addTelegramCode({ telegramCode: phoneOtp, fourthStepToken: response?.token });

    setStep(5);
  }

  // onError
  function onError(error: NetworkError) {
    message.error(error.message);
  }
  // onResendSuccess
  function onResendSuccess(response: { token: string }) {
    setIsEditDisabled(true);
    setDeadline(Date.now() + OTP_EXPIRATION_TIME);

    message.info(t("code_resent_successfully"));

    addOtpPlatform({ otpPlatform: state.otpPlatform, thirdStepToken: response?.token });
  }

  // onResendCodeHandler
  const onResendCodeHandler = () => {
    resendSubmit({
      verificationMethod: SEND_OTP_LOCATION[state.otpPlatform],
      token: state.secondStepToken,
    });
  };

  // onSubmitHandler
  const onSubmitHandler = () => {
    form.validateFields().then((values) => {
      submit({
        otpCode: values?.phoneOtp,
        token: state.thirdStepToken,
      });
    });
  };

  return (
    <Form form={form}>
      <section className="flex flex-col gap-3">
        <h3 className="text-text-50 font-bold text-3xl text-center">
          {t("account_verification")}
        </h3>
        <h5 className="text-info-500 font-bold text-xl text-center">
          {t("account_verification_has_been_sent")}
        </h5>
        <aside className="flex flex-col-reverse gap-3 items-center justify-center">
          <div className="flex items-center justify-center">
            {/* <MdEmail className="text-5xl border-r-2 pr-4" /> */}
            {state?.otpPlatform === "whatsapp" ? (
              <IconWhatsapp
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="var(--text-50)"
                stroke="0"
              />
            ) : (
              <IconTelegram
                width="30"
                height="30"
                viewBox="0 0 30 30"
                fill="var(--text-50)"
                stroke="0"
              />
            )}
            <Divider type="vertical" className="!border-s-text-50" />
            <p className="text-text-100 text-sm">
              {state.countryCode?.item?.value + state.phone}
            </p>
            {/* <CustomButton
            icon={<IconNotePencil width="16" height="16" viewBox="0 0 16 16" />}
            iconPosition="end"
            type="link"
            disabled={isEditDisabled}
          >
            {t("edit_number")}
          </CustomButton> */}
          </div>
          <a target="_blank" href="https://t.me/DaneshjouyarBot">
            <CustomButton
              iconPosition="end"
              type="link"
              // disabled={isEditDisabled}
            >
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
            <Countdown value={deadline} onFinish={onCountDownFinish} format="mm:ss" />
          </span>
          <span>
            <CustomButton
              type="link"
              disabled={isEditDisabled}
              onClick={onResendCodeHandler}
              loading={isResendLoading}
            >
              {t("resend_code")}
            </CustomButton>
          </span>
        </p>
        <p className="flex items-center gap-2 w-full">
          <CustomButton
            type="default"
            className="mt-8"
            iconPosition="start"
            icon={<LeftOrRightArrowIcon position="left" />}
            onClick={() => setStep(1)}
            loading={isPending}
          >
            {t("back")}
          </CustomButton>
          <CustomButton
            type="primary"
            className="mt-8 w-full"
            iconPosition="end"
            icon={<LeftOrRightArrowIcon position="right" />}
            onClick={onSubmitHandler}
            loading={isPending}
            disabled={!isContinueButtonEnabled}
          >
            {t("next")}
          </CustomButton>
        </p>
      </section>
    </Form>
  );
};

export default RegisterFourthStep;
