"use client";
import React from "react";
import { menuItems } from "./menuItems";
import { Link, usePathname } from "@/i18n/routing";
import { useTranslations } from "next-intl";

const NavigationLinks = ({ locale }: { locale: string }) => {
  const t = useTranslations("");
  const pathName = usePathname();

  return (
    <div className="hidden md:flex gap-4">
      {menuItems?.map((item) => {
        const isActive = pathName === item?.href;
        return (
          <Link
            lang={locale}
            href={item?.href}
            key={item?.href}
            className={`dark:text-text-50 text-text-50 hover:text-primary dark:hover:text-primary transition-colors ${isActive && "!text-primary-700 dark:!text-primary-700 "}`}
          >
            {t(item?.title)}
          </Link>
        );
      })}
    </div>
  );
};

export default NavigationLinks;
