"use client";
import { USE_MOCK } from "@/configs/global";
import DemoAuthForm from "../_components/DemoAuthForm";
import { Form } from "antd";
import { useState } from "react";
import AuthLogo from "@/app/_components/pageComponents/_shared/AuthLogo/AuthLogo";
import RegisterFirstStep from "./_components/RegisterFirstStep/RegisterFirstStep";
import RegisterSecondStep from "./_components/RegisterSecondStep/RegisterSecondStep";
import RegisterThirdStep from "./_components/RegisterThirdStep/RegisterThirdStep";
import RegisterFourthStep from "./_components/RegisterFourthStep/RegisterFourthStep";
import RegisterFifthStep from "./_components/RegisterFifthStep/RegisterFifthStep";
import RegisterSixthStep from "./_components/RegisterSixthStep/RegisterSixthStep";
import RegisterManagerProvider from "./_state/RegisterManagerContent";
import "./_register.css";

const Register = () => {
  const [step, setStep] = useState<number>(1);
  const [form] = Form.useForm();

  const stepItem: Record<string, React.ReactNode> = {
    1: <RegisterFirstStep setStep={setStep} />,
    2: <RegisterSecondStep setStep={setStep} />,
    3: <RegisterThirdStep setStep={setStep} />,
    4: <RegisterFourthStep setStep={setStep} />,
    5: <RegisterFifthStep setStep={setStep} form={form} />,
    6: <RegisterSixthStep />,
  };
  if (USE_MOCK) return <DemoAuthForm mode="signup" />;

  return (
    <RegisterManagerProvider>
      <main className="mt-10 p-0 md:p-6 bg-transparent md:bg-bg-1  max-w-[93%] md:max-w-[90%] lg:max-w-[50%] mx-auto flex justify-center items-center rounded-3xl">
        <section className="flex flex-col gap-4 bg-bg-0 dark:bg-red custom-login p-2 md:p-6 rounded-3xl w-full">
          <AuthLogo />
          {step === 5 ? (
            <Form className="flex flex-col" layout="vertical" form={form}>
              {stepItem[step]}
            </Form>
          ) : (
            <div className="flex flex-col">{stepItem[step]}</div>
          )}
        </section>
      </main>
    </RegisterManagerProvider>
  );
};

export default Register;
