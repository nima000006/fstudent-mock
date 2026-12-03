import { Form, Progress } from "antd";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import AdditionalInfo from "./_components/AdditionalInfo/AdditionalInfo";
import SaorgConfirmation from "./_components/SaorgConfirmation/SaorgConfirmation";
import PreregistrationPayment from "./_components/PreregistrationPayment/PreregistrationPayment";
import { AdditionalFormType } from "./_components/AdditionalInfo/_api/AdditionalInfoApi.types";
import { usePreRegistrationCountryResidence } from "./_components/AdditionalInfo/_api/AdditionalInfo";

const PreregistrationStep = ({ outerStepPrev }: { outerStepPrev: () => void }) => {
  const [innerStep, setInnerStep] = useState(0);

  const t = useTranslations();
  const params = useSearchParams();
  const requestId = params.get("requestId") ?? params.get("info");
  const [form] = Form.useForm<AdditionalFormType>();

   //? ================================  Api Calls ================================
   // get country residence
    const { data: countryResidence, isFetching: countryResidenceLoading } =
      usePreRegistrationCountryResidence(requestId);

  //* ================================ Util Functions ================================
  const next = () => {
    setInnerStep(innerStep + 1);
  };

  const prev = () => {
    setInnerStep(innerStep - 1);
  };

  const preRegistrationStepContent = [
    {
      id: "21",
      content: <AdditionalInfo data={countryResidence} countryResidenceLoading={countryResidenceLoading} next={next} outerStepPrev={outerStepPrev} form={form}/>,
    },
    {
      id: "22",
      content: <SaorgConfirmation data={countryResidence} prev={prev} next={next} form={form}/>,
    },
    {
      id: "23",
      content: <PreregistrationPayment prev={prev} requestId={requestId} />,
    },
  ];

  const nextStepMsg = ["saorg_confirmation_code", "payment"];
  const prevStepMsg = ["additional_information", "saorg_confirmation_code"];

  return (
    <section className="flex flex-col gap-6 md:flex-row md:gap-5 2xl:gap-6 md:rounded-3xl p-4 2xl:p-6 md:bg-bg-1 ">
      {/* stepper */}
      <div className="flex flex-col justify-between md:p-4 2xl:p-6 bg-bg-0 rounded-3xl">
        <div className="flex justify-between">
          <Progress steps={3} percent={(innerStep + 1) * 33} showInfo={false} />
          <div>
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
      {preRegistrationStepContent[innerStep].content}
    </section>
  );
};

export default PreregistrationStep;
