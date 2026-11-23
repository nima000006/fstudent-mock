import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import BackToLogin from "@/app/_components/pageComponents/_shared/BackToLogin/BackToLogin";
import { Form } from "antd";
import { useTranslations } from "next-intl";
import React from "react";
import { useForgetPasswordAccount } from "../../_shared/_api/userAccount";
import useAlert from "@/hooks/useAlert/useAlert";
import { ForgetPasswordStep } from "../../_types/forgetPassword";
import { useForgetPasswordManagerContext } from "../../_state/useForgetPasswordManagerContext";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";

const EmailForm = ({ setStep }: { setStep: ForgetPasswordStep }) => {
  const t = useTranslations();
  const [form] = Form.useForm<{ email: string }>();
  const { message } = useAlert();
  const { addIdPhoneAndCountry } = useForgetPasswordManagerContext();

  function onSuccess(_response: { token: string }) {
    const values = form.getFieldsValue();
    addIdPhoneAndCountry({ email: values.email });
    setStep(2);
  }

  function onError(error: any) {
    message.error(error?.message || t("something_went_wrong"));
  }

  const { submit, isPending } = useForgetPasswordAccount({ onSuccess, onError });

  const onSubmitForm = async () => {
    try {
      const values = await form.validateFields();
      submit({ email: values.email });
    } catch (error: unknown) {
      throw error;
    }
  };

  return (
    <Form className="flex flex-col gap-6" layout="vertical" form={form}>
      <CustomInput
        name="email"
        label={t("email")}
        placeholder={t("enter_your_email_here")}
        rules={[
          CUSTOM_REQUIRED_RULE(t("please_enter_your_email")),
          { type: "email", message: t("this_is_not_a_valid_email") },
        ]}
      />
      <CustomButton type="primary" onClick={onSubmitForm} loading={isPending}>
        {t("reset_password")}
      </CustomButton>
      <BackToLogin />
    </Form>
  );
};

export default EmailForm;
