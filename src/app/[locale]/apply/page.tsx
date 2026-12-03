"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { USE_MOCK } from "@/configs/global";
import { Steps } from "antd";
import { useTranslations } from "next-intl";
import PreregistrationStep from "./_components/PreRegistration/PreregistrationStep";
import ApplyStep from "./_components/Apply/ApplyStep";

const ApplyContent = () => {
  const params = useSearchParams();
  const [previousStage, setPreviousStage] = useState(false);
  const outerStep = params.get("step") === "2" && !previousStage ? 1 : 0;

  const t = useTranslations();

  //* ================================ Util Functions ================================

  const prev = () => {
    setPreviousStage(true);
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
      {USE_MOCK && <p role="note">{t("demo_apply_notice")}</p>}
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

export default function Apply() {
  return <Suspense fallback={null}><ApplyContent /></Suspense>;
}
