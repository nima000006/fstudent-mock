"use client";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import BackToLogin from "@/app/_components/pageComponents/_shared/BackToLogin/BackToLogin";
import { Form } from "antd";
import Compact from "antd/es/space/Compact";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { useForgetPasswordMobileAccount } from "../../_shared/_api/userAccount";
import useAlert from "@/hooks/useAlert/useAlert";
import { ForgetPasswordStep } from "../../_types/forgetPassword";
import { useForgetPasswordManagerContext } from "../../_state/useForgetPasswordManagerContext";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import { Loading } from "@/app/_components/core/loading";
import { useAllCountries } from "../../../register/_components/RegisterFifthStep/_api/registerFifthStep";

type FormType = {
  codes: {
    label: string;
    title: string;
    value: string;
    key: number;
    item: {
      id: number;
      title: string;
      value: string;
    };
    code: number;
  };
  phone: string;
};

const PhoneForm = ({ setStep }: { setStep: ForgetPasswordStep }) => {
  const t = useTranslations("");
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const { data: countries, isFetching, isSuccess } = useAllCountries(isSelectOpen);
  const [form] = Form.useForm<FormType>();
  const { addPhoneAndCountryCode } = useForgetPasswordManagerContext();
  const { message } = useAlert();
  const { submit, isPending } = useForgetPasswordMobileAccount({ onError, onSuccess });

  //
  async function onSuccess() {
    const values = await form.validateFields();
    addPhoneAndCountryCode({
      countryCode: values?.codes?.item?.value,
      phone: values?.phone,
      regionMobileNumberId: values?.codes?.item?.id,
    });
    setStep(4); // step for selecting method of mobile (telegram or whatsapp)
  }
  function onError() {
    message.error("error");
  }

  // onSubmitForm
  async function onSubmitForm() {
    const values = await form.validateFields();
    let phone = values.phone;
    let countryCode = values.codes?.item?.value;

    if (phone?.startsWith("0")) {
      phone = phone.substring(1);
    }
    if (countryCode?.startsWith("+")) {
      countryCode = countryCode.substring(1);
    }
    // const finalNumber = countryCode + phone;
    submit({
      mobileNumber: phone,
      regionMobileNumberId: values.codes?.item?.id,
    });
  }
  return (
    <Form
      className="flex flex-col text-text-50 gap-4"
      layout="vertical"
      form={form}
      style={{ direction: "ltr" }}
    >
      <label htmlFor="phoneSection" className="text-text-500 text-sm flex gap-1">
        <span className="text-error-500">*</span>
        <span> {t("phone_number")}</span>
      </label>
      <Compact className="items-baseline" id="phoneSection">
        <CustomSelect
          name="codes"
          form={form}
          options={countries?.map((item: any) => {
            return {
              id: item?.id,
              // title: (
              //   <div className="flex gap-1">
              //     <span>{item?.title}</span>
              //     <span>({item?.countryCode})</span>
              //   </div>
              // ),
              title: `${item?.title} (${item?.countryCode})`,
              value: item?.countryCode,
            };
          })}
          className="w-[50%]"
          placeholder="98"
          onDropdownVisibleChange={(open) => setIsSelectOpen(open)}
          isLoading={isFetching}
          // notFoundContent={<div>{t("loading")}</div>}
          notFoundContent={
            !isSuccess ? (
              <div>
                <Loading />
              </div>
            ) : undefined
          }
          rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_code_number"))]}
        />
        <CustomInput
          name="phone"
          className="phoneNumber w-full"
          // label="."
          placeholder={t("enter_your_phone_number")}
          rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_phone_number"))]}
        />
      </Compact>

      <CustomButton type="primary" onClick={onSubmitForm} loading={isPending}>
        {t("reset_password")}
      </CustomButton>
      <BackToLogin />
    </Form>
  );
};

export default PhoneForm;
