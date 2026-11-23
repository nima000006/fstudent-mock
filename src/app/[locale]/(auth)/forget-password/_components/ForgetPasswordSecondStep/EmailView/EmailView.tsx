"use client";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomOTP from "@/app/_components/core/antdComponents/customOtp/CustomOtp";
import { IconClockCountdown, IconSocialsEmail } from "@/app/_components/core/icons/icons";
import useAlert from "@/hooks/useAlert/useAlert";
import { CountdownProps, Divider, Form, Statistic } from "antd";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { useForgetPasswordManagerContext } from "../../../_state/useForgetPasswordManagerContext";
import { ForgetPasswordStep } from "../../../_types/forgetPassword";
import BackToLogin from "@/app/_components/pageComponents/_shared/BackToLogin/BackToLogin";
import { useValidateOtpUpdate } from "../_api/forgetPasswordSecondStep";
import { OTP_EXPIRATION_TIME } from "@/configs/global";
import { useForgetPasswordAccount } from "../../../_shared/_api/userAccount";

const EmailView = ({ setStep }: { setStep: ForgetPasswordStep }) => {
  const t = useTranslations();
  const [form] = Form.useForm<{ otp: string }>();
  const { message } = useAlert();
  const [isEditDisabled, setIsEditDisabled] = useState(true);
  const [isContinueButtonEnabled, setIsContinueButtonEnabled] = useState(false);
  const [deadline, setDeadline] = useState(Date.now() + OTP_EXPIRATION_TIME);
  const { state, addOtpCode } = useForgetPasswordManagerContext();
  const { isPending, submit } = useValidateOtpUpdate({ onError, onSuccess });
  const { isPending: isResendLoading, submit: resendOtp } = useForgetPasswordAccount({
    onError,
    onSuccess: onResendSuccess,
  });

  const { Countdown } = Statistic;

  // onCountDownFinish
  const onCountDownFinish: CountdownProps["onFinish"] = () => {
    setIsEditDisabled(false);
    message.info(t("resend_code_alert"), 4);
    // setDeadline(Date.now() + 1000 * 4);
  };

  // onResendCodeHandler
  const onResendCodeHandler = () => {
    resendOtp({ email: state?.email });
  };

  // onError
  function onError(error: any) {
    message.error(error?.message);
  }

  // onSuccess
  async function onSuccess() {
    const { otp } = await form.validateFields();
    addOtpCode({ otpCode: otp });
    setStep(3);
  }

  // onResendSuccess
  function onResendSuccess() {
    setIsEditDisabled(true);
    setDeadline(Date.now() + OTP_EXPIRATION_TIME);
    message.info(t("code_resent_successfully"));
  }

  // onEmailSubmitHandler
  const onEmailSubmitHandler = async () => {
    const values = await form.validateFields();
    submit({ otpCode: values?.otp });
  };
  return (
    <Form
      form={form}
      onKeyUp={({ code }) => {
        if (code === "Enter") {
          onEmailSubmitHandler();
        }
      }}
    >
      <section className="flex flex-col gap-3">
        <h3 className="text-text-50 font-bold text-3xl text-center">
          {t("password_reset")}
        </h3>
        <h5 className="text-info-500 font-bold text-xl text-center">
          {t("we_send_a_code_to_this_email")}
        </h5>
        <aside className="flex items-center justify-center">
          <IconSocialsEmail
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="text-text-50"
            stroke="0"
            fill="var(--text-50)"
          />
          <Divider type="vertical" className="!border-s-text-50" />
          <p className="text-text-100 text-sm">{state.email}</p>
        </aside>
        <CustomOTP
          name="otp"
          length={4}
          className="text-primary-100"
          autoFocus
          inputMode="tel"
          style={{ direction: "ltr" }}
          onInput={(value) => setIsContinueButtonEnabled(value?.length === 4)}
        />
        <p className="flex justify-between items-center">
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
        <CustomButton
          type="primary"
          className="mt-8"
          iconPosition="end"
          onClick={onEmailSubmitHandler}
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

export default EmailView;
