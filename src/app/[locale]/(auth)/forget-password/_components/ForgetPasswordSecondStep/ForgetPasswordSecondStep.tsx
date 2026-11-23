import React from "react";
import { ForgetPasswordStep } from "../../_types/forgetPassword";
import { useForgetPasswordManagerContext } from "../../_state/useForgetPasswordManagerContext";
import EmailView from "./EmailView/EmailView";
import PhoneView from "./PhoneView/PhoneView";

const ForgetPasswordSecondStep = ({ setStep }: { setStep: ForgetPasswordStep }) => {
  const { state } = useForgetPasswordManagerContext();

  const isEmailView = state?.email?.length > 0;

  if (isEmailView) {
    return <EmailView setStep={setStep} />;
  }
  return <PhoneView setStep={setStep} />;
};

export default ForgetPasswordSecondStep;
