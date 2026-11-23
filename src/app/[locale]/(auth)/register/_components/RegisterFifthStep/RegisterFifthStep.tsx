"use client";
import React, { useState } from "react";
import { FormInstance } from "antd";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomDatePicker from "@/app/_components/core/antdComponents/CustomDatePicker/CustomDatePicker";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import { useRegisterManagerContext } from "../../_state/userRegisterManagerContext";
import { useAllCountries, useSignUpFifthStep } from "./_api/registerFifthStep";
import useAlert from "@/hooks/useAlert/useAlert";
import { NetworkError } from "@/types/network-error.interface";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";

const RegisterFifthStep = ({
  form,
  setStep,
}: {
  form: FormInstance<{
    nationality: string;
    firstName: string;
    lastName: string;
    middleName: string;
    gender: number;
    birthDate: string;
  }>;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const t = useTranslations("");

  const { message } = useAlert();

  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const { state, addUserInfo } = useRegisterManagerContext();

  const { data: countries, isFetching } = useAllCountries(isSelectOpen);

  const { isPending, submit } = useSignUpFifthStep({ onSuccess, onError });

  // onSuccess
  function onSuccess(response: { token: string }) {
    message.success(t("successfully_registered"));

    addUserInfo({ fifthStepToken: response.token });

    setStep(6);
  }

  // onError
  function onError(error: NetworkError) {
    message.error(error.message);
  }

  const onSubmitHandler = async () => {
    form.submit();
    const values = await form.validateFields();

    submit({
      token: state?.fourthStepToken,
      birthDate: dayjs(values?.birthDate)?.format(""),
      lastname: values?.lastName,
      middleName: values?.middleName,
      genderId: values?.gender,
      firstname: values?.firstName,
      nationalityRegionId: values?.nationality,
    });
  };
  return (
    <section className="flex flex-col gap-4">
      <h3 className="font-bold text-text-50 text-3xl text-center">
        {t("identity_information")}
      </h3>
      <CustomAlert
        message={t("please_consider")}
        description={t("identity_alert_description")}
        showIcon
        type="warning"
        closeIcon
      />
      <aside className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
        <CustomSelect
          name="nationality"
          options={countries?.map((item) => {
            return { title: item?.title, id: item?.id, value: item?.countryCode };
          })}
          label={t("nationality")}
          placeholder={t("select_your_nationality")}
          isLoading={isFetching}
          onDropdownVisibleChange={(open) => setIsSelectOpen(open)}
          rules={[CUSTOM_REQUIRED_RULE(t("please_select_you_nationality"))]}
        />
        <CustomInput
          name="firstName"
          placeholder={t("select_your_first_name")}
          label={t("first_name")}
          rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_first_name"))]}
        />
        <CustomInput
          name="lastName"
          placeholder={t("select_your_last_name")}
          label={t("last_name")}
          rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_last_name"))]}
        />
        <CustomInput
          name="middleName"
          placeholder={t("select_your_middle_name")}
          label={
            <p className="flex gap-1 items-center">
              <span>{t("middle_name")}</span>
              <span className="text-xs text-neutral-600">({t("optional")})</span>
            </p>
          }
        />
        <CustomSelect
          name="gender"
          options={[
            { title: t("man"), id: 1 },
            { title: t("woman"), id: 2 },
          ]}
          label={t("gender")}
          placeholder={t("select_your_gender")}
          rules={[CUSTOM_REQUIRED_RULE(t("please_select_your_gender"))]}
        />
        <CustomDatePicker
          name="birthDate"
          label={t("birthday")}
          placeholder={t("select_your_date_of_birth")}
          rules={[CUSTOM_REQUIRED_RULE(t("please_select_your_date_of_birth"))]}
        />
      </aside>
      <CustomButton
        type="primary"
        className="mt-8"
        iconPosition="end"
        icon={<LeftOrRightArrowIcon position="right" />}
        onClick={onSubmitHandler}
        loading={isPending}
      >
        {t("submit")}
      </CustomButton>
    </section>
  );
};

export default RegisterFifthStep;
