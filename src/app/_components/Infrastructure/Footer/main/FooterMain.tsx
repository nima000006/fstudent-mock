import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import React from "react";

type CategoryItemsTypes = {
  title: string;
  href: string;
};

const categoryItems: CategoryItemsTypes[] = [
  {
    title: "Home",
    href: "/",
  },
  // {
  //   title: "field-of-study",
  //   href: "/field-of-study",
  // },
  {
    title: "branches",
    href: "/branches",
  },
  {
    title: "Services",
    href: "/services",
  },
  {
    title: "News",
    href: "/news",
  },
  // {
  //   title: "living_in_iran",
  //   href: "/living-in-iran",
  // },

  // {
  //   title: "about_us",
  //   href: "/about",
  // },
];

type SupplierTypes = {
  title: string;
  href: string;
};

const supplierItems: SupplierTypes[] = [
  {
    title: "tourism_magazine",
    href: "/",
  },
  {
    title: "privacy_policy",
    href: "/",
  },
];

const FooterMain = () => {
  const t = useTranslations("");
  return (
    <div className="relative p-12 ">
      {/* Primary Gradient Background */}
      <div className="absolute inset-0 "></div>

      {/* Glassmorphism Effect */}
      <div className="absolute inset-0 "></div>

      {/* Content */}
      <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
        {/* First Part */}

        {/* Second Part */}
        <div className="flex flex-col">
          <p className="mb-4 font-bold capitalize">{t("category")}</p>
          {categoryItems?.map((item) => {
            return (
              <Link className="" href={item?.href} key={item?.href}>
                {t(item?.title)}
              </Link>
            );
          })}
        </div>

        {/* Third Part */}
        <div className="flex flex-col">
          <p className="mb-4 font-bold capitalize">{t("supplier")}</p>
          {supplierItems?.map((item) => {
            return (
              <Link className="" href={item?.href} key={item?.href}>
                {t(item?.title)}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FooterMain;
