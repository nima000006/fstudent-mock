import { IconUniversityLogoBlue } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";
import React from "react";

const AuthLogo = () => {
  const t = useTranslations("");
  return (
    <section className="flex flex-col gap-2 text-center w-full justify-center items-center">
      <div className="flex items-center justify-center bg-bg-1 rounded-full size-44 ">
        <IconUniversityLogoBlue
          width="77"
          height="108"
          viewBox="0 0 77 108"
          fill="#2A88EE"
          // className="bg-primary-600"
          className=""
          stroke="#ffffff0"
        />
      </div>
      <h1 className="font-bold text-text-50 text-3xl">{t("azad_university")}</h1>
      <p className="text-text-200 text-sm">{t("islamic_azad-university")}</p>
    </section>
  );
};

export default AuthLogo;
