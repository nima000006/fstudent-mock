import { Button } from "@/app/_components/core/Button";
import HeaderLogo from "@/lib/UI/HeaderLogo/HeaderLogo";
import LanguageSwitcher from "@/lib/UI/LanguageSwitcher/LanguageSwitcher";
import NavigationLinks from "@/lib/UI/NavigationLinks/NavigationLinks";
import ThemeSwitcher from "@/lib/UI/ThemeSwitcher/ThemeSwitcher";
import { useTranslations } from "next-intl";
import React from "react";
import MobileHeader from "../MobileHeader/MobileHeader";

const Header = ({ locale }: { locale: string }) => {
  const t = useTranslations("");

  return (
    <>
      <nav className="container h-full">
        <div className="flex items-center justify-between md:justify-evenly h-full">
          {/* LOGO */}
          <div className="flex justify-center items-center">
            <HeaderLogo />
            {/* <IconAzadLogo width={234} height={51} viewBox="0 0 233 51" fill={fillColor} /> */}

            {/* //! V2 */}
            {/* <AzadUniversityBanner /> */}

            {/* //! V1 */}
            {/* <Image
        alt="university-logo"
        src="/images/azadLogo.svg"
        color="red"
        width={223}
        height={51}
        style={{ color: "red" }}
      /> */}
          </div>

          {/* MAIN MENU ITEMS */}
          <NavigationLinks locale={locale} />

          {/* ACTION BUTTONS */}
          <div className="hidden md:flex gap-4 ">
            <LanguageSwitcher locale={locale} />
            <Button variant="primary">{t("apply")}</Button>
            <Button
              className="text-xs md:text-sm"
              variant="primary"
              shape="full"
              isOutline={true}
            >
              {t("login-sign-up")}
            </Button>
          </div>

          {/*  THEME BUTTON */}
          <ThemeSwitcher />

          {/* MOBILE HEADER */}
          <MobileHeader locale={locale} />
        </div>
      </nav>
    </>
  );
};

export default Header;
