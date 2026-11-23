import { Form } from "antd";
import React from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomPassword from "@/app/_components/core/antdComponents/CustomPassword/CustomPassword";
import { useRegisterManagerContext } from "../../_state/userRegisterManagerContext";
import { SignInSixthStepResponse, useNewSignUpSixthStep } from "./_api/registerSixthStep";
import useAlert from "@/hooks/useAlert/useAlert";
import { NetworkError } from "@/types/network-error.interface";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";

const RegisterSixthStep = () => {
  const t = useTranslations("");
  const { message } = useAlert();

  const router = useRouter();

  const [form] = Form.useForm<{ password: string; confirmPassword: string }>();

  const { state, addPasswordAndConfirmPassword } = useRegisterManagerContext();

  const { isPending, submit } = useNewSignUpSixthStep({ onError, onSuccess });

  // onError
  function onError(error: NetworkError) {
    message.error(error.message);
  }

  function onSuccess(response: SignInSixthStepResponse) {
    const password = form.getFieldValue("password");
    const confirmPassword = form.getFieldValue("confirmPassword");
    addPasswordAndConfirmPassword({
      password,
      confirmPassword,
      access_token: response?.accessToken?.access_token,
    });
    router.push("/login");
  }

  // onSubmitHandler
  const onSubmitHandler = () => {
    form.validateFields().then((values) => {
      submit({
        password: values.password,
        confirmPassword: values.confirmPassword,
        header: state.fifthStepToken,
      });
    });
  };

  return (
    <Form form={form} layout="vertical">
      <article className="flex flex-col gap-8">
        <h3 className="text-text-50 font-bold text-3xl text-center ">
          {t("set_password")}
        </h3>
        <aside className="flex flex-col">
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
            icon={<LeftOrRightArrowIcon position="right" />}
            onClick={onSubmitHandler}
            loading={isPending}
          >
            {t("next")}
          </CustomButton>
        </aside>
      </article>
    </Form>
  );
};

export default RegisterSixthStep;
