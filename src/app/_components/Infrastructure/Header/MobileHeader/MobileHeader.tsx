"use client";
import { IconHamburgerMenu } from "@/app/_components/core/icons/icons";
import { Link, usePathname } from "@/i18n/routing";
import { menuItems } from "@/lib/UI/NavigationLinks/menuItems";
import ThemeSwitcher from "@/lib/UI/ThemeSwitcher/ThemeSwitcher";
import { getTextPosition } from "@/utils/global/globalUtil";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import CustomDrawer from "@/app/_components/core/antdComponents/CustomDrawer/CustomDrawer";
import CustomDrawerHeader from "@/app/_components/core/antdComponents/CustomDrawer/CustomDrawerHeader/CustomDrawerHeader";
import HeaderLogo from "@/lib/UI/HeaderLogo/HeaderLogo";
import LanguageSwitcher from "@/lib/UI/LanguageSwitcher/LanguageSwitcher";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { useTheme } from "next-themes";
import "./_mobileHeader.css";
import SignUpOrProfileButton from "../_shared/SignUpOrProfileButton/SignUpOrProfileButton";

const MobileHeader = ({ locale }: { locale: string }) => {
  const pathName = usePathname();
  const t = useTranslations("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const defaultPosition = getTextPosition(locale);
  const { resolvedTheme } = useTheme();
  const closeDrawerHandler = () => {
    setIsDrawerOpen(false);
  };
  const isDark = resolvedTheme === "dark";

  return (
    <>
      <CustomDrawer
        open={isDrawerOpen}
        onClose={closeDrawerHandler}
        placement={defaultPosition}
        className={isDark ? "mobile-nav-container-dark" : "mobile-nav-container-light"}
        // setIsOpen={setIsDrawerOpen}
        // hasSpecialHeader={true}
        size="default"
        // contentClassName="flex flex-col justify-between h-full"
        // header={
        //   <div className="p-2 bg-base-100 flex justify-between items-center">
        //     <HeaderLogo />
        //     <span className="text-4xl px-2" onClick={() => setIsDrawerOpen(false)}>
        //       &times;
        //     </span>
        //   </div>
        // }
      >
        <div>
          <CustomDrawerHeader
            closeDrawerHandler={closeDrawerHandler}
            hasLeftSide
            leftSideContent={<HeaderLogo />}
          />
          <div className="flex justify-between items-center">
            <div className="flex sm:hidden">
              <LanguageSwitcher locale={locale} />
            </div>
            <span>
              <ThemeSwitcher />
            </span>
          </div>
          <div>
            {/* MENU ITEMS */}
            <div className="flex flex-col py-8 ">
              {menuItems?.map((item) => {
                const isActive = pathName === item?.href;
                return (
                  <Link
                    key={item?.href}
                    href={item?.href}
                    className={`p-4 dark:text-text-50 text-text-50 hover:text-primary dark:hover:text-primary transition-colors ${isActive && "bg-primary-500 text-neutral-50 dark:text-neutral-50 rounded-lg"}`}
                    // className="flex w-full py-4 justify-between"
                    onClick={closeDrawerHandler}
                  >
                    <span>{t(item?.title)}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex sm:hidden w-full gap-4">
          <Link href="/study-finder" className="w-full">
            <CustomButton
              type="primary"
              size="large"
              className="w-full"
              onClick={closeDrawerHandler}
            >
              {t("apply")}
            </CustomButton>
          </Link>
          <SignUpOrProfileButton
            isMobileSize={true}
            closeDrawerHandler={closeDrawerHandler}
          />
          {/* <CustomButton
            className="w-full"
            type="primary"
            variant="outlined"
            size="large"
            ghost
          >
            <Link href="/login">{t("login-sign-up")}</Link>
          </CustomButton> */}
        </div>
      </CustomDrawer>
      <span
        className="flex justify-center items-center md:hidden w-[40px] h-[40px] bg-primary rounded-full"
        onClick={() => setIsDrawerOpen(true)}
      >
        <IconHamburgerMenu
          className="text-white fill-white text-4xl cursor-pointer"
          stroke="0"
        />
      </span>
    </>
  );
};
export default MobileHeader;
