"use client";
import React, { useState } from "react";
import { Form } from "antd";
import { useSession } from "next-auth/react";
import { useRouter } from "@/i18n/routing";
import Compact from "antd/es/space/Compact";
import { useTranslations } from "next-intl";
import useAlert from "@/hooks/useAlert/useAlert";
import DontHaveAccountText from "@/app/_components/pageComponents/_shared/DontHaveAccountText/DontHaveAccountText";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import { IconUnlock } from "@/app/_components/core/icons/icons";
import ForgetPasswordText from "@/app/_components/pageComponents/_shared/ForgetPasswordText/ForgetPasswordText";
import { userLoginWithMobileNew } from "@/actions/auth/authActions";
import { messageResolver } from "@/utils/messageResolver";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import CustomPassword from "@/app/_components/core/antdComponents/CustomPassword/CustomPassword";
import { useAllCountries } from "../../../register/_components/RegisterFifthStep/_api/registerFifthStep";
import "./_phoneNumber.css";

type FormType = {
  phone: string;
  codes: {
    code: number;
    item: {
      id: number;
      title: string;
      value: string;
    };
  };
  password: string;
};

const PhoneForm = () => {
  const t = useTranslations("");
  const { message } = useAlert();
  const [form] = Form.useForm<FormType>();
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const { data: countries, isFetching, isSuccess } = useAllCountries(isSelectOpen);
  const { update } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async () => {
    const values = await form.validateFields();
    setIsLoading(true);

    let phone = values.phone;
    const regionId = values.codes?.item.id;

    // remove leading zero
    if (phone?.startsWith("0")) phone = phone.slice(1);



    try {
      const response = await userLoginWithMobileNew({
        mobileNumber: phone,
        regionMobileNumberId: regionId ?? undefined,
        password: values.password,
      });

      if (response.isSuccess) {
        message.success(t(response.message));
        await update();
        router.push("/");
      } else {
        message.error(t(messageResolver((response.message as any).message)));
      }
    } catch (_) {
      message.error(t(messageResolver("unknown_error")));
    } finally {
      setIsLoading(false);
    }
  };

  const onFormKeyDown = ({ code }: React.KeyboardEvent<HTMLFormElement>) => {
    if (code === "Enter") onSubmit();
  };

  return (
    <Form
      className="flex flex-col text-text-50 login-phone"
      layout="vertical"
      form={form}
      onKeyDown={onFormKeyDown}
    >
      <label className="text-text-500 text-sm flex gap-1">
        <span className="text-error-500">*</span>
        <span>{t("phone_number")}</span>
      </label>

      <Compact className="items-end">
        <CustomSelect
          name="codes"
          form={form}
          options={countries?.map((item) => ({
            id: item.id,
            title: `${item.title} (${item.countryCode})`,
            value: item.countryCode,
          }))}
          className="w-[50%]"
          placeholder="98"
          onDropdownVisibleChange={(open) => setIsSelectOpen(open)}
          rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_country_code"))]}
          isLoading={isFetching}
          notFoundContent={!isSuccess ? <div>{t("loading")}</div> : undefined}
        />

        <CustomInput
          name="phone"
          className="phoneNumber w-full"
          placeholder={t("enter_your_phone_number")}
          rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_phone_number"))]}
        />
      </Compact>

      <CustomPassword
        name="password"
        label={t("password")}
        className="text-text-50"
        placeholder={t("enter_your_password_here")}
        rules={[
          CUSTOM_REQUIRED_RULE(t("please_enter_the_password")),
          {
            pattern:
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
            message: t(
              "password_must_be_at_least_8_characters_long_and_contain_at_least_one_lowercase_letter_one_uppercase_letter_one_number_and_one_special_character"
            ),
          },
        ]}
      />

      <ForgetPasswordText />

      <CustomButton
        type="primary"
        className="mt-8"
        htmlType="submit"
        icon={
          <IconUnlock
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--neutral-50)"
          />
        }
        iconPosition="end"
        loading={isLoading}
        onClick={onSubmit}
      >
        {t("login")}
      </CustomButton>

      <DontHaveAccountText />
    </Form>
  );
};

export default PhoneForm;
