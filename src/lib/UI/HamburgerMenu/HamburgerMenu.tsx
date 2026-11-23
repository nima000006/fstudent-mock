"use client";
import { Drawer } from "@/app/_components/core/drawer";
import {
  IconHamburgerMenu,
  IconLeft,
  IconRight,
} from "@/app/_components/core/icons/icons";
import { useState } from "react";
import HeaderLogo from "../HeaderLogo/HeaderLogo";
import { Button } from "@/app/_components/core/Button";
import { useTranslations } from "next-intl";
import { menuItems } from "../NavigationLinks/menuItems";
import { Link } from "@/i18n/routing";
import { getTextDirection } from "@/utils/global/globalUtil";
import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";

const HamburgerMenu = ({ locale }: { locale: string }) => {
  const t = useTranslations("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const dir = getTextDirection(locale);
  const Icon = dir === "rtl" ? IconLeft : IconRight;

  return (
    <>
      <Drawer
        isOpen={isDrawerOpen}
        setIsOpen={setIsDrawerOpen}
        hasSpecialHeader={true}
        size="large"
        contentClassName="flex flex-col justify-between h-full"
        header={
          <div className="p-2 bg-base-100 flex justify-between items-center">
            <HeaderLogo />
            <span className="text-4xl px-2" onClick={() => setIsDrawerOpen(false)}>
              &times;
            </span>
          </div>
        }
      >
        <div>
          {/* ACTION BUTTONS */}
          <div className="flex w-full gap-4">
            <Button
              className="text-xs md:text-sm"
              variant="primary"
              shape="full"
              isOutline={true}
            >
              {t("login-sign-up")}
            </Button>
            <Button variant="primary" shape="full" className="text-xs md:text-sm">
              {t("apply")}
            </Button>
          </div>
          {/* MENU ITEMS */}
          <div className="flex flex-col py-8  divide-y-2 divide-primary">
            {menuItems?.map((item) => {
              return (
                <Link
                  key={item?.href}
                  href={item?.href}
                  className="flex w-full py-4 justify-between"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  <span>{t(item?.title)}</span>
                  <span>
                    <Icon />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex justify-end items-center">
          {/* <span>
            <LanguageSwitcher locale={locale} />
          </span> */}
          <span>
            <ThemeSwitcher />
          </span>
        </div>
      </Drawer>
      <span
        className="flex justify-center items-center md:hidden bg-primary rounded"
        onClick={() => setIsDrawerOpen(true)}
      >
        <IconHamburgerMenu className="text-4xl cursor-pointer" />
      </span>
    </>
  );
};

export default HamburgerMenu;
