import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import React from "react";

const DoHaveAccount = () => {
  const t = useTranslations("");
  return (
    <section
      className="mt-4 flex gap-1
     justify-center items-center"
    >
      <p className="text-text-50 text-sm">{t("do_you_have_an_account")}</p>
      <Link href="/login" className="text-primary-600 text-base">
        {t("login")}
      </Link>
    </section>
  );
};

export default DoHaveAccount;
