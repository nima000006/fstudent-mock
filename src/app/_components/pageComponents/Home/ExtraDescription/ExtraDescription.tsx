import { useTranslations } from "next-intl";
import React from "react";

const ExtraDescription = () => {
  const t = useTranslations();
  return (
    <section className="max-w-[80%] mx-auto flex flex-col gap-4">
      <h3 className="text-text-50 font-bold text-2xl">{t("extra_description_title")}</h3>
      <aside className="text-text-300 text-base">{t("extra_description_info")}</aside>
    </section>
  );
};

export default ExtraDescription;
