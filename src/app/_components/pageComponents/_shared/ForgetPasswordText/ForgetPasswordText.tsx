import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import React from "react";

const ForgetPasswordText = () => {
  const t = useTranslations("");
  return (
    <Link href="/forget-password" className="text-primary-600 text-center">
      {t("forgot_password?")}
    </Link>
  );
};

export default ForgetPasswordText;
