"use client";
import React, { useState } from "react";
import { ForgetPasswordStep } from "../../_types/forgetPassword";
import { Tabs, TabsProps } from "antd";
import EmailForm from "../EmailForm/EmailForm";
import PhoneForm from "../phoneForm/PhoneForm";
import {
  IconDeviceMobileSpeaker,
  IconEnvelopeSimpleOpen,
} from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";
import "./_forgetPasswordFirstStep.css";

const ForgetPasswordFirstStep = ({ setStep }: { setStep: ForgetPasswordStep }) => {
  const t = useTranslations();

  const items: TabsProps["items"] = [
    {
      label: t("email"),
      key: "email",
      icon: (
        <IconEnvelopeSimpleOpen
          width="16"
          viewBox="0 0 16 17"
          stroke="0"
          fill="var(--text-50)"
        />
      ),
    },
    {
      label: t("phone"),
      key: "phone",
      icon: (
        <IconDeviceMobileSpeaker
          width="17"
          height="17"
          viewBox="0 0 17 17"
          stroke="0"
          fill="var(--text-50)"
        />
      ),
    },
  ];

  const [currentItem, setCurrentItem] = useState<string>("email");
  const onChange = (key: string) => {
    setCurrentItem(key);
  };

  return (
    <section className="flex flex-col gap-6 forget-password-page-container">
      <h3 className="text-text-50 text-3xl font-bold text-center">
        {t("forgot_password?")}
      </h3>
      <Tabs
        defaultActiveKey="1"
        items={items}
        onChange={onChange}
        size="large"
        activeKey={currentItem}
        centered
      />
      {currentItem === "email" ? (
        <EmailForm setStep={setStep} />
      ) : (
        <PhoneForm setStep={setStep} />
      )}
    </section>
  );
};

export default ForgetPasswordFirstStep;
