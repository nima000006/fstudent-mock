"use client";
import { useState } from "react";
import { Steps } from "antd";
import { useTranslations } from "next-intl";
import PreregistrationStep from "./_components/PreRegistration/PreregistrationStep";
import ApplyStep from "./_components/Apply/ApplyStep";

const Apply = (props: { searchParams: { step: string } }) => {
  const searchParams = props.searchParams;
  const step = +searchParams?.step - 1;

  const [outerStep, setOuterStep] = useState(step ? step : 0);

  const t = useTranslations();

  //* ================================ Util Functions ================================

  const prev = () => {
    setOuterStep(outerStep - 1);
  };

  const applyContent = [
    {
      id: 1,
      content: <ApplyStep />,
    },
    {
      id: 2,
      content: <PreregistrationStep outerStepPrev={prev} />,
    },
  ];

  return (
    <main className="flex flex-col gap-6 md:gap-10 2xl:gap-20 py-4 md:py-6 2xl:py-10 px-4 md:px-8 2xl:px-[124px]">
      {/* stepper */}
      <section>
        <Steps
          current={outerStep}
          items={[
            {
              title: t("apply"),
            },
            {
              title: t("pre_registration"),
            },
          ]}
        />
      </section>
      <>{applyContent[outerStep].content}</>
    </main>
  );
};

export default Apply;
