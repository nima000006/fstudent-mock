import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconUserCircle } from "@/app/_components/core/icons/icons";
import { Link, usePathname } from "@/i18n/routing";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import "./_signUpOrProfileButton.css";

const SignUpOrProfileButton = ({
  isMobileSize = false,
  closeDrawerHandler,
}: {
  isMobileSize?: boolean;
  closeDrawerHandler?: () => void;
}) => {
  const t = useTranslations("");
  const { status } = useSession();
  const pathName = usePathname();
  const isProfile = pathName.includes("profile");

  const isAuthenticated = status === "authenticated";
  return (
    <>
      {isAuthenticated ? (
        <Link href={"/profile"} onClick={() => closeDrawerHandler?.()} className="w-full">
          <CustomButton
            type="default"
            color={isProfile ? "primary" : "default"}
            variant="outlined"
            icon={
              <IconUserCircle
                width="16"
                height="17"
                viewBox="0 0 16 17"
                stroke="0"
                fill={isProfile ? "var(--primary-700)" : "var(--text-50)"}
              />
            }
            className={`text-text-50 ${isMobileSize ? "w-full" : ""}`}
            size={isMobileSize ? "large" : "middle"}
          >
            {t("profile")}
          </CustomButton>
        </Link>
      ) : status === "loading" ? (
        <div className="w-24">loading...</div>
      ) : (
        <Link
          href={"/login"}
          className={`text-text-50 ${isMobileSize ? "w-full" : ""}`}
          onClick={() => closeDrawerHandler?.()}
        >
          <CustomButton
            type="default"
            className={`text-text-50 !p-2 ${isMobileSize ? "w-full" : ""}`}
            size={isMobileSize ? "large" : "middle"}
          >
            {t("login-sign-up")}
          </CustomButton>
        </Link>
      )}
    </>
  );
};

export default SignUpOrProfileButton;
