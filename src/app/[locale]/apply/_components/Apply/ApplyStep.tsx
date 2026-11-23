import { Progress } from "antd";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import AcademicInfo from "./_components/AcademicInfo/AcademicInfo";
import ApplyStepOverview from "./_components/Overview/ApplyStepOverview";
import UploadingApplyDocument from "./_components/Document/UploadingApplyDocument";
import "./_applyStep.css";

const ApplyStep = () => {
  const [innerStep, setInnerStep] = useState(0);

  const t = useTranslations();

  //* ================================ Util Functions ================================
  const next = () => {
    setInnerStep(innerStep + 1);
  };

  const prev = () => {
    setInnerStep(innerStep - 1);
  };

  const applyStepContent = [
    {
      id: "11",
      content: <AcademicInfo next={next} />,
    },
    {
      id: "12",
      content: <UploadingApplyDocument next={next} prev={prev} />,
    },
    {
      id: "13",
      content: <ApplyStepOverview prev={prev} />,
    },
  ];

  const nextStepMsg = ["uploading_documents", "overview"];
  const prevStepMsg = ["academic_residential_information", "uploading_documents"];

  return (
    <section className="flex flex-col w-full gap-4 md:gap-5 2xl:gap-5">
      <h3 className="text-text-50 text-2xl md:text-3xl 2xl:text-[38px] font-bold">
        {t("start_apply")}
      </h3>
      <div className="flex flex-col gap-6 md:flex-row md:gap-5 2xl:gap-6 md:rounded-3xl p-4 2xl:p-6 md:bg-bg-1 ">
        {/* stepper */}
        <div className="flex flex-col justify-between md:p-4 2xl:p-6 bg-bg-0 rounded-3xl">
          <div className="flex justify-between">
            <Progress steps={3} percent={(innerStep + 1) * 33} showInfo={false} />
            <div className="text-text-500">
              <span>{t("step")}</span>
              <span>{innerStep + 1}</span>
            </div>
          </div>
          <div className="hidden md:flex md:flex-col md:gap-[10px] md:mt-auto">
            {innerStep < 2 && (
              <p className="text-text-200 text-sm">
                {t("next_step")}: {t(nextStepMsg[innerStep])}
              </p>
            )}

            {innerStep > 0 && (
              <p className="text-text-200 text-sm">
                {t("previous_step")}: {t(prevStepMsg[innerStep - 1])}
              </p>
            )}
          </div>
        </div>
        {/* content */}
        {applyStepContent[innerStep].content}
      </div>
    </section>
  );
};

export default ApplyStep;
