"use client";
import { USE_MOCK } from "@/configs/global";
import useAlert from "@/hooks/useAlert/useAlert";
import { useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { NetworkError } from "@/types/network-error.interface";
import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import { Form } from "antd";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import CustomDatePicker from "@/app/_components/core/antdComponents/CustomDatePicker/CustomDatePicker";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { useUpdateStudentWithoutExternalToken } from "./_api/identityInfo";
import AuthLogo from "@/app/_components/pageComponents/_shared/AuthLogo/AuthLogo";
import dayjs from "dayjs";
import { usePreRegistrationCountryResidence } from "../../apply/_components/PreRegistration/_components/AdditionalInfo/_api/AdditionalInfo";
import IdentityInfoReadOnly from "./_components/IdentityInfoReadOnly/IdentityInfoReadOnly";
import { useAllCountries } from "../register/_components/RegisterFifthStep/_api/registerFifthStep";

const IdentityInfo = () => {
  const t = useTranslations("");
  const [form] = Form.useForm<{
    birthDate: string;
    firstName: string;
    lastName: string;
    gender: number;
    middleName: string;
    nationality: string;
  }>();
  const { message } = useAlert();
  const router = useRouter();
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  //? ================================  Api Calls ================================
  // get country residence
  const { data: countryResidence, isFetching: countryResidenceLoading } =
    usePreRegistrationCountryResidence();

  const { data: countries, isFetching } = useAllCountries(isSelectOpen);

  const { isPending, submit } = useUpdateStudentWithoutExternalToken({
    onSuccess,
    onError,
  });

  // onSuccess
  function onSuccess() {
    message.success(t("successfully_registered"));
    router.push(USE_MOCK ? "/profile" : "/login");
  }

  // onError
  function onError(error: NetworkError) {
    message.error(error.message);
  }

  const onSubmitHandler = async () => {
    form.submit();
    const values = await form.validateFields();

    submit({
      birthDate: dayjs(values?.birthDate)?.format(""),
      lastName: values?.lastName,
      middleName: values?.middleName,
      gender: Number((values.gender as unknown as {code?:number})?.code ?? values.gender),
      firstName: values?.firstName,
      nationalityRegionId: String((values.nationality as unknown as {code?:number})?.code ?? values.nationality),
    });
  };
  return (
    <main className="mt-10 p-0 md:p-6 bg-transparent md:bg-bg-1  max-w-[93%] md:max-w-[90%] lg:max-w-[50%] mx-auto flex justify-center items-center rounded-3xl">
      <section className="flex flex-col gap-4 bg-bg-0 dark:bg-red custom-login p-2 md:p-6 rounded-3xl w-full">
        <AuthLogo />
        <Form form={form} layout="vertical">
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
            {countryResidence?.hasRequest ? (
              <IdentityInfoReadOnly
                data={countryResidence}
                loading={countryResidenceLoading}
              />
            ) : (
              <>
                <aside className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8">
                  <CustomSelect
                    name="nationality"
                    form={form}
                    options={countries?.map((item: any) => {
                      return {
                        title: item?.title,
                        value: item?.countryCode,
                        id: item?.id,
                      };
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
                        <span className="text-xs text-neutral-600">
                          ({t("optional")})
                        </span>
                      </p>
                    }
                  />
                  <CustomSelect
                    name="gender"
                    form={form}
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
                  onClick={onSubmitHandler}
                  loading={isPending}
                >
                  {t("submit")}
                </CustomButton>{" "}
              </>
            )}
          </section>
        </Form>
      </section>
    </main>
  );
};

export default IdentityInfo;
