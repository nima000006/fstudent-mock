import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import React from "react";

const DontHaveAccountText = () => {
  const t = useTranslations("");
  return (
    <section
      className="mt-4 flex gap-1
     justify-center items-center"
    >
      <p className="text-text-50 text-sm">{t("dont_you_have_an_account")}</p>
      <Link href="/register" className="text-primary-600 text-base">
        {t("create_an_account")}
      </Link>
    </section>
  );
};

export default DontHaveAccountText;
