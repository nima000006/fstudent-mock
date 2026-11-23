"use client";

import React, { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { getSession } from "next-auth/react";
import { useTheme } from "next-themes";
import {
  IconHamburgerMenu,
  IconHome,
  IconUserCircle,
} from "@/app/_components/core/icons/icons";
import { getTextPosition } from "@/utils/global/globalUtil";
import CustomDrawer from "@/app/_components/core/antdComponents/CustomDrawer/CustomDrawer";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { Link, useRouter } from "@/i18n/routing";
import LogoutButton from "../LogoutButton/LogoutButton";
import { userLogout } from "@/actions/auth/authActions";
import { useAllRequestCountProfile } from "../../_api/ProfileApi";
import Div from "@/app/_components/core/Div/Div";
import useAlert from "@/hooks/useAlert/useAlert";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import "./_profileHeader.css";

const ProfileHeader = ({ locale }: { locale: string }) => {
  const t = useTranslations("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<number>(0);
  const { resolvedTheme, setTheme } = useTheme();
  const defaultPosition = getTextPosition(locale);
  const { message } = useAlert();
  const router = useRouter();
  const [signOutState, signOutAction] = useFormState(userLogout, undefined);
  // const { resolvedTheme } = useTheme();
  const { data } = useSession();
  const closeDrawerHandler = () => {
    setIsDrawerOpen(false);
  };
  const isDark = resolvedTheme === "dark";

  const userName = { data: data?.user?.email?.split("@")[0] };

  //? ================================  Api Calls ================================
  // get request count
  const { data: requestCountData, isFetching: isRequestCountLoading } =
    useAllRequestCountProfile();

  //* ================================ Util Functions ================================
  const handelMenuClick = (index: number) => {
    setActiveMenu(index);

    // send index to url
    router.push({ pathname: "/profile", query: { id: index } });

    setIsDrawerOpen(false);
  };

  useEffect(() => {
    if (signOutState?.isSuccess) {
      const fetchSession = async () => await getSession();
      fetchSession();
      message.success(t(signOutState?.message));
      router.push("/");
    }
  }, [signOutState, router]);

  const menuItem = [
    t("all", { data: requestCountData?.totalCount }),
    t("pending_request", { data: requestCountData?.pendingCount }),
    t("confirmed", { data: requestCountData?.confirmedCount }),
    t("rejected_request", { data: requestCountData?.rejectedCount }),
    t("returned_request", { data: requestCountData?.returnedCount }),
  ];

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
  return (
    <>
      <CustomDrawer
        open={isDrawerOpen}
        onClose={closeDrawerHandler}
        placement={defaultPosition}
        className={`${isDark ? "mobile-nav-container-dark" : "mobile-nav-container-light"}`}
        size="default"
      >
        <div>
          <div>
            <aside className=" p-6 rounded-[10px] col-span-1">
              <Div loading={isRequestCountLoading}>
                <div className="flex gap-2 align-center mb-6 ">
                  <div className="bg-bg-3 p-3 rounded-full">
                    <IconUserCircle
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      stroke="0"
                      fill="var(--primary-600)"
                    />
                  </div>
                  <h2 className="flex items-center">
                    <span>{userName?.data}</span>
                  </h2>
                </div>
                <h1 className="mb-3">{t("requests")}</h1>
                <nav>
                  <ul className="flex flex-col gap-3">
                    {menuItem?.map((item, index) => (
                      <li
                        className={`py-[9px] pl-10 pr-4 rounded-lg cursor-pointer ${activeMenu === index && "bg-primary-500 dark:bg-surface-blue"}`}
                        key={index}
                        onClick={() => handelMenuClick(index)}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </nav>
              </Div>
            </aside>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <section className="flex flex-col gap-6">
          <div className="flex w-full gap-4 justify-around">
            <CustomButton
              shape="round"
              className="md:flex profile-header-custom-button"
              onClick={toggleTheme}
              type="primary"
              icon={
                isDark ? (
                  <MdLightMode className="size-5" color="white" />
                ) : (
                  <MdDarkMode className="size-5" />
                )
              }
            />

            <Link href="/">
              <CustomButton
                type="primary"
                shape="round"
                className="profile-header-custom-button"
              >
                <IconHome
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  stroke="0"
                  fill="var(--neutral-50)"
                />
              </CustomButton>
            </Link>
          </div>
          <form action={signOutAction}>
            <LogoutButton />
          </form>
        </section>
      </CustomDrawer>
      <span
        className="flex justify-center items-center md:hidden"
        onClick={() => setIsDrawerOpen(true)}
      >
        <IconHamburgerMenu
          className="text-white text-4xl cursor-pointer"
          fill="var(--text-50)"
          stroke="0"
        />
      </span>
    </>
  );
};
export default ProfileHeader;
