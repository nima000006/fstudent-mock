"use client";
import { USE_MOCK } from "@/configs/global";
import DemoAuthForm from "../_components/DemoAuthForm";
import AuthLogo from "@/app/_components/pageComponents/_shared/AuthLogo/AuthLogo";
import { useState } from "react";
import ForgetPasswordFirstStep from "./_components/ForgetPasswordFirstStep/ForgetPasswordFirstStep";
import ForgetPasswordSecondStep from "./_components/ForgetPasswordSecondStep/ForgetPasswordSecondStep";
import ForgetPasswordThirdStep from "./_components/ForgetPasswordThirdStep/ForgetPasswordThirdStep";
import SelectMethodMobile from "./_components/SelectMethodMobile/SelectMethodMobile";
import ForgetPasswordLastStepMobile from "./_components/ForgetPasswordLastStepMobile/ForgetPasswordLastStepMobile";
import ForgetPasswordManagerProvider from "./_state/forgetPasswordMangerContext";
import "./_forgetPassword.css";

const ForgetPassword = () => {
  const [step, setStep] = useState<number>(1);

  const stepItem: Record<string, React.ReactNode> = {
    1: <ForgetPasswordFirstStep setStep={setStep} />,
    2: <ForgetPasswordSecondStep setStep={setStep} />,
    3: <ForgetPasswordThirdStep />,
    4: <SelectMethodMobile setStep={setStep}  />, //step between 1 and 2 just for mobile 
    5: <ForgetPasswordLastStepMobile />, //last step just for mobile 
  };
  if (USE_MOCK) return <DemoAuthForm mode="recovery" />;

  return (
    <ForgetPasswordManagerProvider>
      <main className="mt-10 p-0 md:p-6 bg-transparent md:bg-bg-1  max-w-[93%] md:max-w-[90%] lg:max-w-[50%] mx-auto flex justify-center items-center rounded-3xl">
        <section className="flex flex-col gap-4 bg-bg-0 dark:bg-red custom-login p-2 md:p-6 rounded-3xl w-full">
          <AuthLogo />
          {stepItem[step]}
        </section>
      </main>
    </ForgetPasswordManagerProvider>
  );
};

export default ForgetPassword;
