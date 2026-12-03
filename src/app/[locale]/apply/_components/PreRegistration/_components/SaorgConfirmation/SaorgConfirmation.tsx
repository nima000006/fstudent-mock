import { USE_MOCK } from "@/configs/global";
import React from "react";
import { Form } from "antd";
import { useTranslations } from "next-intl";
import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import { IconAttachment, IconKey } from "@/app/_components/core/icons/icons";
import { REQUIRED_RULE } from "@/lib/validationSchema";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";
import {
  SaorgConfirmationProps,
  SendPreRegistrationRequest,
} from "./_api/SaorgConfirmation.types";
import { useSendPreRegistration } from "./_api/SaorgConfirmation";
import { useRouter } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import useAlert from "@/hooks/useAlert/useAlert";
import { NetworkError } from "@/types/http-errors.interface";

const SaorgConfirmation = ({data, prev, next, form }: SaorgConfirmationProps) => {
  const params = useSearchParams();
  const router = useRouter();
  const { message } = useAlert();
  const t = useTranslations();
  const requestId = params?.get("requestId") ?? params?.get("info");

  //? ================================  Api Calls ================================
  // send info
  const { isPending, submit } = useSendPreRegistration({
    onSuccess: onSuccess,
    onError: onError,
  });

  //* ================================ Util Functions ================================
  // on Success
  function onSuccess() {
    if (USE_MOCK) next();
    else router.replace({ pathname: "/profile" });
  }

  // on Error
  function onError(error: NetworkError) {
    message.error(error.message);
  }

  const submitHandler = () => {
    const formData = form.getFieldsValue(true);

    form?.validateFields().then(() => {
      const requestData: SendPreRegistrationRequest = {
        address: formData?.residentialAddress,
        cityResidenceId: +formData?.residenceCity?.code,
        fatherName: data?.secondaryUpdate ? null : formData?.fatherName,
        maritalId: formData?.maritalStatus?.code,
        parentNationalityId: data?.secondaryUpdate ? null : formData?.fatherNationality?.code,
        religionId: data?.secondaryUpdate ? null : formData?.religion?.code,
        saorgCode: formData?.saorgCode,
        zipCode: formData?.postalCode,
      };

      submit({
        id: requestId,
        data: requestData,
      });
    });
  };

  return (
    <Form layout="vertical" form={form}>
      <div className="flex flex-col grow gap-6 md:gap-8 2xl:gap-10 md:p-4 2xl:p-6 bg-bg-0 rounded-3xl">
        {/* title */}
        <div className="flex items-center gap-2">
          <IconKey
            width="48"
            height="48"
            viewBox="0 0 48 48"
            style={{
              color: "var(--primary-500)",
            }}
          />
          <hr className="min-h-[54px] md:min-h-12 2xl:min-h-12 w-[1px] bg-text-300 " />
          <h5 className="text-text-50 text-lg md:text-xl 2xl:text-2xl">
            {t("saorg_confirmation_code")}
          </h5>
        </div>
        {/* Info */}
        <CustomAlert
          message={t("what_is_saorg")}
          description={t(USE_MOCK ? "demo_saorg_description" : "saorg_definition")}
          showIcon
          type="info"
          closeIcon
        />
        {/* code */}
        <div className="flex flex-col">
          <CustomInput
            name="saorgCode"
            label={t("saorg_code")}
            placeholder="32413213"
            rules={[REQUIRED_RULE]}
          />
          {!USE_MOCK && <a href="https://www.saorg.ir/" className="flex gap-2">
            <IconAttachment
              width="16"
              height="16"
              viewBox="0 0 16 16"
              stroke="0"
              fill="var(--primary-500)"
            />
            <span>www.saorg.ir</span>
          </a>}
        </div>
        {/* buttons */}
        <div className="flex justify-between">
          <CustomButton
            icon={<LeftOrRightArrowIcon position="left" />}
            iconPosition="start"
            onClick={prev}
          >
            {t("back")}
          </CustomButton>
          <CustomButton
            icon={<LeftOrRightArrowIcon position="right" />}
            iconPosition="end"
            loading={isPending}
            onClick={submitHandler}
          >
            {t("submit")}
          </CustomButton>
        </div>
      </div>
    </Form>
  );
};

export default SaorgConfirmation;
