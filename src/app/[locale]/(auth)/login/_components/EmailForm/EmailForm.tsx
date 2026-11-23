"use client";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import { Form } from "antd";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { IconUnlock } from "@/app/_components/core/icons/icons";
import { userLoginWithEmailNew } from "@/actions/auth/authActions";
import useAlert from "@/hooks/useAlert/useAlert";
import { useRouter } from "@/i18n/routing";
import { messageResolver } from "@/utils/messageResolver";
import ForgetPasswordText from "@/app/_components/pageComponents/_shared/ForgetPasswordText/ForgetPasswordText";
import DontHaveAccountText from "@/app/_components/pageComponents/_shared/DontHaveAccountText/DontHaveAccountText";
import CustomPassword from "@/app/_components/core/antdComponents/CustomPassword/CustomPassword";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import { useSession } from "next-auth/react";

const EmailForm = () => {
  const t = useTranslations("");
  const [form] = Form.useForm<{ email: string; password: string }>();
  const { update } = useSession();
  const { message } = useAlert();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      const values = await form.validateFields();
      const response = await userLoginWithEmailNew({
        email: values.email,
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
    } finally {
      setIsLoading(false);
    }
  };

  const onFormKeyDown = ({ code }: React.KeyboardEvent<HTMLFormElement>) => {
    if (code === "Enter") {
      onSubmit();
    }
  };

  return (
    <Form
      className="flex flex-col"
      layout="vertical"
      form={form}
      onKeyDown={onFormKeyDown}
    >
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
        icon={
          <IconUnlock
            width="16"
            height="16"
            viewBox="0 0 16 16"
            stroke="0"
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

export default EmailForm;
