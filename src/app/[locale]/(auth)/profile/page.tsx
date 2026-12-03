"use client";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { getSession } from "next-auth/react";
import RequestCard from "./_components/RequestCard/RequestCard/RequestCard";
import {
  useAllRequestCountProfile,
  useAllRequestProfile,
  useUserInfo,
} from "./_api/ProfileApi";
import Div from "@/app/_components/core/Div/Div";
import { IconUserProfileCircle } from "@/app/_components/core/icons/icons";
import { Link, useRouter } from "@/i18n/routing";
import NoRequest from "./_components/RequestStatus/NoRequest/NoRequest";
import LogoutButton from "./_components/LogoutButton/LogoutButton";
import { useFormState } from "react-dom";
import { userLogout } from "@/actions/auth/authActions";
import useAlert from "@/hooks/useAlert/useAlert";
import "./_page.css";

const Profile = () => {
  const searchParams = useSearchParams();
  const requestedMenu = Number(searchParams.get("id"));
  const id = Number.isInteger(requestedMenu) && requestedMenu >= 0 && requestedMenu <= 4 ? requestedMenu : 0;
  const t = useTranslations("");
  const [signOutState, signOutAction] = useFormState(userLogout, undefined);
  const { message } = useAlert();

  const router = useRouter();

  //? ================================  Api Calls ================================
  // get request
  const { data: requestData, isFetching: isProfileLoading } = useAllRequestProfile(+id);

  // get request count
  const { data: requestCountData, isFetching: isRequestCountLoading } =
    useAllRequestCountProfile();
  const { data: userInfo, isFetching: isUserInfoLoading } = useUserInfo();

  //? ================================ Effects ================================
  useEffect(() => {
    if (signOutState?.isSuccess) {
      const fetchSession = async () => await getSession();
      fetchSession();
      message.success(t(signOutState?.message));
      router.push("/");
    }
  }, [signOutState, router]);

  //* ================================ Util Functions ================================
  const userFullName =
    `${userInfo?.firstname || ""} ${userInfo?.lastname || ""}`.trim() || "User";
  const handelMenuClick = (index: number) => {
    // send index to url
    router.replace({ pathname: "/profile", query: { id: index } });
  };

  const profileItems = [
    t("all", { data: requestCountData?.totalCount ?? 0 }),
    t("pending_request", { data: requestCountData?.pendingCount ?? 0 }),
    t("confirmed", { data: requestCountData?.confirmedCount ?? 0 }),
    t("rejected_request", { data: requestCountData?.rejectedCount ?? 0 }),
    t("returned_request", { data: requestCountData?.returnedCount ?? 0 }),
  ];

  //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
  return (
    <section className="grid md:grid-cols-5 px-4 py-6 md:p-6 2xl:px-[124px] 2xl:py-10">
      <aside className=" bg-bg-1 p-2 rounded-[10px] col-span-1 grid md:h-screen">
        <Div className="flex flex-col justify-between" loading={isRequestCountLoading}>
          <div>
            <h1 className="mb-3 px-4 py-[9px]">{t("requests")}</h1>
            <nav>
              <ul className="flex flex-col gap-3">
                {profileItems?.map((item, index) => (
                  <li
                    key={index}>
                    <button type="button" aria-pressed={id === index} className={`w-full text-start py-[9px] ps-10 pe-4 rounded-lg cursor-pointer ${id === index ? "bg-primary-500 dark:bg-surface-blue" : ""}`} onClick={() => handelMenuClick(index)}>
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <Link
              href="/identity-info"
              className="flex gap-1 align-center justify-center"
            >
              <div className="bg-bg-3 p-3 rounded-full">
                <IconUserProfileCircle
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  stroke="0"
                  fill="var(--primary-600)"
                />
              </div>
              <Div className="flex items-center" loading={isRequestCountLoading}>
                <h2>
                  <span className="text-primary-600 text-sm">{userFullName}</span>
                </h2>
              </Div>
            </Link>

            <form action={signOutAction}>
              <LogoutButton />
            </form>
          </div>
        </Div>
      </aside>

      <main className="flex flex-col col-span-4 md:h-screen md:overflow-y-auto scrollbar">
        <Div
          loading={isProfileLoading}
          className="flex flex-col gap-4 p-4 md:px-6 md:py-8 2xl:px-8 2xl:py-10"
        >
          <Div loading={isUserInfoLoading}>
            <h1 className="text-xl md:text-2xl 2xl:text-3xl">
              {" "}
              {`${t("hi")} ${userFullName}`}
            </h1>
          </Div>
          {requestData?.length === 0 ? (
            <NoRequest />
          ) : (
            <>
              {requestData?.map((item) => {
                return <RequestCard data={item} key={item?.requestId} />;
              })}
            </>
          )}
        </Div>
      </main>
    </section>
  );
};

export default function ProfilePage() {
  return <Suspense fallback={null}><Profile /></Suspense>;
}
