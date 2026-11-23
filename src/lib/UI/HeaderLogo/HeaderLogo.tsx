"use client";
import { IconUniversityLogo } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";

const HeaderLogo = () => {
  const t = useTranslations("");
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const fillColor = theme === "light" ? "#000000" : "#ffffff";
  // const strokeColor = theme === "light" ? "#ffffff0" : "#ffffff0";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-36 h-[51px]" />; // Or a loading placeholder if preferred
  }
  return (
    <div className="flex items-center gap-2">
      <IconUniversityLogo
        viewBox="0 0 36 51"
        width={36}
        height={51}
        fill={fillColor}
        stroke="#ffffff0"
      />
      <p className="hidden xl:flex flex-col text-start gap-1">
        <span className="font-semibold text-base-25 dark:text-white">
          {t("azad_university")}
        </span>
        <span className="text-xs text-base-25 dark:text-white">
          {t("islamic_azad-university")}
        </span>
      </p>
    </div>
  );
};

export default HeaderLogo;
