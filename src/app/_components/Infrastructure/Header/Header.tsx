"use client";
import { FC } from "react";
import { PiGraduationCap } from "react-icons/pi";
import ProfileHeader from "@/app/[locale]/(auth)/profile/_components/ProfileHeader/ProfileHeader";
import ScrollableHeader from "@/lib/UI/ScrollableHeader/ScrollableHeader";
import HeaderLogo from "@/lib/UI/HeaderLogo/HeaderLogo";
import NavigationLinks from "@/lib/UI/NavigationLinks/NavigationLinks";
import LanguageSwitcher from "@/lib/UI/LanguageSwitcher/LanguageSwitcher";
import ThemeSwitcher from "@/lib/UI/ThemeSwitcher/ThemeSwitcher";
import MobileHeader from "./MobileHeader/MobileHeader";
import { useTranslations } from "next-intl";
import CustomButton from "../../core/antdComponents/CustomButton/CustomButton";
import { Link, usePathname } from "@/i18n/routing";
import SignUpOrProfileButton from "./_shared/SignUpOrProfileButton/SignUpOrProfileButton";
import "./_header.css";

interface Props {
  locale: string;
}

export const Header: FC<Props> = ({ locale }) => {
  const t = useTranslations("");
  const path = usePathname();
  const isProfile = path === "/profile";

  return (
    <ScrollableHeader>
      <nav className=" h-full sm:px-10">
        <div className="flex items-center justify-between gap-2 h-full px-4 sm:px-0 ">
          {/* LOGO */}
          <div className="flex items-center gap-4 md:items-end whitespace-nowrap">
            <div className="flex justify-center items-center">
              <HeaderLogo />
            </div>

            {/* MAIN MENU ITEMS */}
            <NavigationLinks locale={locale} />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4">
              {/* ACTION BUTTONS */}
              <div className="hidden sm:flex gap-2 items-center">
                <LanguageSwitcher locale={locale} />
                <SignUpOrProfileButton />
                {/* <CustomButton type="primary" variant="outlined" ghost>
                <Link href={"login"}>{t("login-sign-up")}</Link>
              </CustomButton> */}
                <Link href={"/study-finder"}>
                  <CustomButton type="primary" className="!p-1">
                    {t("apply_now")}
                    <PiGraduationCap />
                  </CustomButton>
                </Link>
              </div>

              {/*  THEME BUTTON */}
              <div className="hidden md:flex">
                <ThemeSwitcher />
              </div>
            </div>

            {/* MOBILE HEADER */}
            {isProfile ? (
              <ProfileHeader locale={locale} />
            ) : (
              <MobileHeader locale={locale} />
            )}
          </div>
        </div>
      </nav>
    </ScrollableHeader>
  );
};
