import React from "react";
import { Form, Radio } from "antd";
import { SetStep } from "@/app/[locale]/(auth)/register/types/register.types";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconTelegram, IconWhatsapp } from "@/app/_components/core/icons/icons";
import CustomRadioGroup from "@/app/_components/core/antdComponents/CustomRadioGroup/CustomRadioGroup";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";
import { NetworkError } from "@/types/network-error.interface";
import useAlert from "@/hooks/useAlert/useAlert";
import { useSelectMobileMethod } from "./api/selectMethodMobile";
import "./_selectMethodMobile.css";

export const SEND_OTP_LOCATION_FORGET_PASSWORD: Record<string, number> = {
  telegram: 0,
  whatsapp: 1,
  sms: 2,
  call: 3,
};
const SelectMethodMobile = ({ setStep }: SetStep) => {
  const t = useTranslations("");
  const [form] = Form.useForm<{ platform: string }>();
  const { message } = useAlert();

  const { submit, isPending } = useSelectMobileMethod({
    onSuccess: (_response) => {
      // ذخیره token و حرکت به مرحله بعد
      setStep(2);
    },
    onError: (error: NetworkError) => {
      message.error(error.message);
    },
  });

  const onSubmitHandler = () => {
    const otpPlatform = form.getFieldValue("platform");
    if (otpPlatform) {
      // اینجا ID رو از SEND_OTP_LOCATION_FORGET_PASSWORD می‌گیریم
      const methodId = SEND_OTP_LOCATION_FORGET_PASSWORD[otpPlatform];
      submit(methodId); // فقط number می‌فرستیم چون body نداریم
    } else {
      message.error(t("please_choose_a_method"));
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
              <IconTelegram
                width="30"
                height="30"
                viewBox="0 0 30 30"
                fill="var(--text-50)"
                stroke="0"
              />
              <span>Telegram</span>
            </div>
          </Radio>
          <Radio
            value="whatsapp"
            className="w-full bg-bg-2 size-40 rounded-xl flex items-center"
            disabled
          >
            <div className="flex flex-col items-center ">
              <IconWhatsapp
                width="30"
                height="30"
                viewBox="0 0 30 30"
                fill="var(--text-50)"
                stroke="0"
              />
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

export default SelectMethodMobile;
