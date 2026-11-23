"use client";
import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import Compact from "antd/es/space/Compact";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import DoHaveAccount from "../DoHaveAccount";
import { SetStep } from "../../types/register.types";
import { useSignUpFirstStep } from "./_api/registerFirstStep";
import { NetworkError } from "@/types/network-error.interface";
import useAlert from "@/hooks/useAlert/useAlert";
import { Form } from "antd";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import { useRegisterManagerContext } from "../../_state/userRegisterManagerContext";
import { SubmitForm } from "./_types/registerFirstStep.types";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";
import { useAllCountries } from "../RegisterFifthStep/_api/registerFifthStep";

const RegisterFirstStep = ({ setStep }: SetStep) => {
  const t = useTranslations("");
  const { addIdEmailPhoneAndCountry } = useRegisterManagerContext();

  const [form] = Form.useForm<SubmitForm>();
  const { message } = useAlert();
  const { isPending, submit } = useSignUpFirstStep({
    onSuccess: onSuccess,
    onError: onError,
  });

  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const { data: countries, isFetching, isSuccess } = useAllCountries(isSelectOpen);

  // onSuccess
  function onSuccess(response: { token: string }) {
    addIdEmailPhoneAndCountry({
      id: response,
      email: form.getFieldValue("email"),
      phone: form.getFieldValue("phone"),
      countryCode: form.getFieldValue("codes"),
      firstStepToken: response?.token,
    });

    setStep(2);
  }

  // onError
  function onError(error: NetworkError) {
    message.error(error.message);
  }

  // onSubmitHandler
  const onSubmitHandler = () => {
    form.validateFields().then((values) => {
      let phone = values.phone;
      const countryId = values.codes?.item?.id;

      if (phone?.startsWith("0")) {
        phone = phone.substring(1);
      }

      submit({
        email: values.email,
        mobileNumber: phone,
        regionMobileNumberId: countryId,
      });
    });
  };

  return (
    <Form form={form} layout="vertical">
      <article className="flex flex-col gap-6">
        <CustomAlert
          type="warning"
          closable
          showIcon
          message={t("register_alert_title")}
          description={t("register_alert_description")}
        />
        <h3 className="text-text-50 font-bold text-3xl text-center">
          {t("create_an_account")}
        </h3>
        <aside className="flex flex-col gap-2">
          <CustomInput
            name="email"
            label={t("email")}
            className="text-text-50"
            placeholder={t("enter_your_email_here")}
            rules={[
              CUSTOM_REQUIRED_RULE(t("please_enter_your_email")),
              {
                type: "email",
                message: t("this_is_not_a_valid_email"),
              },
            ]}
          />
          <label htmlFor="phoneSection" className="text-text-500 text-sm flex gap-1">
            <span className="text-error-500">*</span>
            <span> {t("phone_number")}</span>
          </label>
          <Compact
            className="items-baseline"
            id="phoneSection"
            style={{ direction: "ltr" }}
          >
            <CustomSelect
              name="codes"
              form={form}
              options={countries?.map((item) => {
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
              notFoundContent={!isSuccess ? <div>{t("loading")}</div> : undefined}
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
          <CustomButton
            type="primary"
            className="mt-8"
            iconPosition="end"
            icon={<LeftOrRightArrowIcon position="right" />}
            loading={isPending}
            onClick={onSubmitHandler}
          >
            {t("next")}
          </CustomButton>
          <DoHaveAccount />
        </aside>
      </article>
    </Form>
  );
};

export default RegisterFirstStep;
