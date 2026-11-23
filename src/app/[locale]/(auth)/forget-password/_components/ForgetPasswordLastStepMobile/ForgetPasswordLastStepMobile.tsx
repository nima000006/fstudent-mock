import React from "react";
import CustomPassword from "@/app/_components/core/antdComponents/CustomPassword/CustomPassword";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { Form } from "antd";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import { useSetNewPasswordMobile } from "./api/forgetPasswordLastStepMobile";
import useAlert from "@/hooks/useAlert/useAlert";
import { useRouter } from "@/i18n/routing";

const ForgetPasswordLastStepMobile = () => {
  const t = useTranslations();
  const [form] = Form.useForm<{ password: string; confirmPassword: string }>();
  const { message } = useAlert();
  const { isPending, submit } = useSetNewPasswordMobile({ onError, onSuccess });
  const router = useRouter();

  // onError
  function onError(error: any) {
    message.error(error?.message);
  }
  // onSuccess
  function onSuccess() {
    localStorage.removeItem("X-Temporary-Token");
    router.replace("/login");
    message.success(t("password_changed_successfully"));
  }

  // onSubmitHandler
  const onSubmitHandler = async () => {
    const { password, confirmPassword } = await form.validateFields();

    submit({
      confirmPassword,
      password,
    });
  };

  return (
    <Form form={form} layout="vertical">
      <aside className="flex flex-col">
        <h3 className="text-text-50 font-bold text-3xl text-center ">
          {t("set_password")}
        </h3>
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
        <CustomPassword
          name="confirmPassword"
          label={t("confirm_password")}
          className="text-text-50"
          placeholder={t("enter_your_password_here")}
          dependencies={["password"]}
          rules={[
            CUSTOM_REQUIRED_RULE(t("please_enter_the_password")),
            {
              pattern:
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
              message: t(
                "password_must_be_at_least_8_characters_long_and_contain_at_least_one_lowercase_letter_one_uppercase_letter_one_number_and_one_special_character"
              ),
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error(t("passwords_do_not_match")));
              },
            }),
          ]}
        />

        <CustomButton
          type="primary"
          className="mt-8"
          iconPosition="end"
          onClick={onSubmitHandler}
          loading={isPending}
        >
          {t("reset_password")}
        </CustomButton>
      </aside>
    </Form>
  );
};

export default ForgetPasswordLastStepMobile;
