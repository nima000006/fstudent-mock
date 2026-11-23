import { useTranslations } from "next-intl";
import React from "react";
import CustomButton from "../../core/antdComponents/CustomButton/CustomButton";
import { Link } from "@/i18n/routing";

const LandingOverlay = () => {
  const t = useTranslations("");
  return (
    <main className="relative z-10 flex flex-col items-center justify-center h-full text-center dark:text-text-50 text-text-50 min-h-svh">
      <section className="flex flex-col gap-4 max-w-[80%]">
        <h1 className="text-4xl">{t("landing_main_title")}</h1>
        <p>{t("landing_main_description")}</p>
        <Link href="/study-finder" className="w-full">
          <CustomButton type="primary" size="large" className="w-full">
            {t("landing_main_title")}
          </CustomButton>
        </Link>
      </section>
    </main>
  );
};

export default LandingOverlay;
