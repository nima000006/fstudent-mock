"use client";
import React, { useState } from "react";
import { SetStep } from "../../types/register.types";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconClockCountdown, IconSocialsEmail } from "@/app/_components/core/icons/icons";
import CustomOTP from "@/app/_components/core/antdComponents/customOtp/CustomOtp";
import { CountdownProps, Divider, Form, Statistic } from "antd";
import useAlert from "@/hooks/useAlert/useAlert";
import { useRegisterManagerContext } from "../../_state/userRegisterManagerContext";
import { useNewSignUpSecondStep, useResendEmailOtp } from "./_api/registerSecondStep";
import { NetworkError } from "@/types/network-error.interface";
import { OTP_EXPIRATION_TIME } from "@/configs/global";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";

const RegisterSecondStep = ({ setStep }: SetStep) => {
  const t = useTranslations("");
  const [isContinueButtonEnabled, setIsContinueButtonEnabled] = useState(false);
  const [form] = Form.useForm<{ otp: string }>();
  const { state, addEmailCode } = useRegisterManagerContext();
  const { isPending: isResendLoading, submit: resendSubmit } = useResendEmailOtp({
    onError,
    onSuccess: onResendSuccess,
  });
  const { message } = useAlert();
  const [isEditDisabled, setIsEditDisabled] = useState(true);
  const [deadline, setDeadline] = useState(Date.now() + OTP_EXPIRATION_TIME);
  const { Countdown } = Statistic;

  const { isPending, submit } = useNewSignUpSecondStep({ onError, onSuccess: onSuccess });

  // onSuccess
  function onSuccess(response: { token: string }) {
    const emailCode = form.getFieldValue("otp");

    addEmailCode({ emailCode, secondStepToken: response?.token });

    setStep(3);
  }

  // onError
  function onError(error: NetworkError) {
    message.error(error.message);
  }

  // onResendSuccess
  function onResendSuccess(response: { token: string }) {
    setIsEditDisabled(true);
    setDeadline(Date.now() + OTP_EXPIRATION_TIME);

    const emailCode = form.getFieldValue("otp");

    addEmailCode({ emailCode, secondStepToken: response?.token });

    message.info(t("code_resent_successfully"), 8);
  }

  // onSubmitHandler
  const onSubmitHandler = () => {
    form.validateFields().then((values) => {
      submit({
        otpCode: values.otp,
        token: state.firstStepToken,
      });
    });
  };

  // onCountDownFinish
  const onCountDownFinish: CountdownProps["onFinish"] = () => {
    setIsEditDisabled(false);
    message.info(t("resend_code_alert"), 4);
    // setDeadline(Date.now() + 1000 * 4);
  };

  // onResendCodeHandler
  const onResendCodeHandler = () => {
    resendSubmit({ token: state.firstStepToken });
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
          {/* <CustomButton
            icon={<IconNotePencil width="16" height="16" viewBox="0 0 16 16" />}
            iconPosition="end"
            type="link"
            // disabled={isEditDisabled}
            disabled={true}
          >
            {t("edit_email")}
          </CustomButton> */}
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

export default RegisterSecondStep;
