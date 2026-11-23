import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import landingDesc from "../../../../../../public/images/landing-desc.webp";

const Description = () => {
  const t = useTranslations();
  return (
    <section className="flex flex-col md:grid md:grid-cols-2 gap-10 max-w-[80%] mx-auto">
      <Image
        src={landingDesc}
        width={568}
        height={352}
        alt="landing-description"
        placeholder="blur"
        className="object-cover rounded-md h-full"
      />
      <section className="flex flex-col gap-4">
        <h3 className="font-bold text-text-50 text-3xl">
          {t("landing-description-title")}
        </h3>
        <p className="text-text-200 text-base">{t("landing-description-info")}</p>
      </section>
    </section>
  );
};

export default Description;
