"use client";
import { USE_MOCK } from "@/configs/global";
import DemoAuthForm from "../_components/DemoAuthForm";
import AuthLogo from "@/app/_components/pageComponents/_shared/AuthLogo/AuthLogo";
import { Tabs, TabsProps } from "antd";
import { useEffect, useState } from "react";
import EmailForm from "./_components/EmailForm/EmailForm";
import PhoneForm from "./_components/PhoneForm/PhoneForm";
import {
  IconDeviceMobileSpeaker,
  IconEnvelopeSimpleOpen,
} from "@/app/_components/core/icons/icons";
import "./_login.css";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import useAlert from "@/hooks/useAlert/useAlert";

const Login = () => {
  const params = useSearchParams();
  const isRedirected = params.get("r") === "redirect";
  const t = useTranslations();
  const { message } = useAlert();

  const [currentItem, setCurrentItem] = useState<string>("email");

  const items: TabsProps["items"] = [
    {
      label: t("email"),
      key: "email",
      icon: (
        <IconEnvelopeSimpleOpen
          width="16"
          height="17"
          viewBox="0 0 16 17"
          // strokeWidth="1"
          stroke="0"
          fill="var(--text-400)"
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
          fill="var(--text-400)"
        />
      ),
    },
  ];

  useEffect(() => {
    if (isRedirected) {
      message.warning(t("log-in-please"), 8);
    }
  }, [isRedirected]);

  const onChange = (key: string) => {
    setCurrentItem(key);
  };
  if (USE_MOCK) return <DemoAuthForm mode="login" accountCreated={params.get("created") === "1"} />;

  return (
    <main className="mt-10 p-0 md:p-6 bg-transparent md:bg-bg-1  max-w-[93%] md:max-w-[90%] lg:max-w-[50%] mx-auto flex justify-center items-center rounded-3xl login-page-container">
      <section className="flex flex-col gap-4 bg-bg-0 dark:bg-red custom-login p-2 md:p-6 rounded-3xl w-full">
        <AuthLogo />
        <Tabs
          defaultActiveKey="1"
          items={items}
          onChange={onChange}
          size="large"
          activeKey={currentItem}
          centered
        />
        {currentItem === "email" ? <EmailForm /> : <PhoneForm />}
      </section>
    </main>
  );
};

export default Login;
