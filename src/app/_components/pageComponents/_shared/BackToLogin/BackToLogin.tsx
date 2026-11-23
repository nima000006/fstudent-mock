import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";
import { Link } from "@/i18n/routing";
import { getTextDirection } from "@/utils/global/globalUtil";
import { useLocale, useTranslations } from "next-intl";
import React from "react";
import "./_backToLogin.css";

const BackToLogin = () => {
  const t = useTranslations();

  const locale = useLocale();
  const direction = getTextDirection(locale);
  return (
    <Link
      href="/login"
      className="text-primary-600 text-base text-center flex justify-center items-center gap-2 back-to-login"
      style={{ direction: direction === "rtl" ? "ltr" : "rtl" }}
    >
      <span>{t("back_to_login")}</span>
      <span>
        <LeftOrRightArrowIcon position="left" />
      </span>
    </Link>
  );
};

export default BackToLogin;
