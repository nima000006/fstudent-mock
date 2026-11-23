import React from "react";
import { SetStep } from "../../types/register.types";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconTelegram, IconWhatsapp } from "@/app/_components/core/icons/icons";
import CustomRadioGroup from "@/app/_components/core/antdComponents/CustomRadioGroup/CustomRadioGroup";
import { Form, Radio } from "antd";
import "./_registerThirdStep.css";
import { useRegisterManagerContext } from "../../_state/userRegisterManagerContext";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";
import { useSignUpNewThirdStep } from "./_api/registerThirdStep";
import { NetworkError } from "@/types/network-error.interface";
import useAlert from "@/hooks/useAlert/useAlert";

export const SEND_OTP_LOCATION: Record<string, number> = {
  telegram: 1,
  whatsapp: 2,
  mobile: 3,
};

const RegisterThirdStep = ({ setStep }: SetStep) => {
  const t = useTranslations("");
  const [form] = Form.useForm<{ platform: string }>();

  const { state, addOtpPlatform } = useRegisterManagerContext();

  const { message } = useAlert();

  const { isPending, submit } = useSignUpNewThirdStep({
    onSuccess: onSuccess,
    onError: onError,
  });

  // onError
  function onError(error: NetworkError) {
    message.error(error.message);
  }

  // onSuccess
  function onSuccess(response: { token: string }) {
    const otpPlatform = form.getFieldValue("platform");

    addOtpPlatform({ otpPlatform, thirdStepToken: response?.token });

    setStep(4);
  }

  // onSubmitHandler
  const onSubmitHandler = () => {
    const otpPlatform = form.getFieldValue("platform");

    if (otpPlatform) {
      submit({
        verificationMethod: SEND_OTP_LOCATION[otpPlatform],
        token: state.secondStepToken,
      });
    }
  };
  return (
    <Form form={form} layout="vertical">
      <section className="flex flex-col">
        <h3 className="text-text-50 font-bold text-3xl text-center">
          {t("verification_method")}
        </h3>
        <h5 className="text-info-500 font-bold text-xl text-center">
          {t("which_method_to_choose")}
        </h5>
        <CustomRadioGroup name="platform" className="custom-radio-group-container">
          <Radio
            value="telegram"
            className="w-full bg-bg-2 size-40 rounded-xl flex items-center"
          >
            <div className="flex flex-col items-center ">
              <span>
                <IconTelegram
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="var(--text-50)"
                  stroke="0"
                />
              </span>
              <span>Telegram</span>
            </div>
          </Radio>
          <Radio
            value="whatsapp"
            className="w-full bg-bg-2 size-40 rounded-xl flex items-center"
            disabled
          >
            <div className="flex flex-col items-center ">
              <span>
                <IconWhatsapp
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="var(--text-50)"
                  stroke="0"
                />
              </span>
              <span>WhatsApp</span>
            </div>
          </Radio>
        </CustomRadioGroup>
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
      </section>
    </Form>
  );
};

export default RegisterThirdStep;
