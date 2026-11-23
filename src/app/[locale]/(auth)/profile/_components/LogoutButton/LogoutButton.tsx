import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconArowSignOut } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";
import React from "react";
import { useFormStatus } from "react-dom";

const LogoutButton = () => {
  const t = useTranslations();
  const { pending } = useFormStatus();
  return (
    <CustomButton
      ghost
      rootClassName="profile-header-container"
      className="w-full !text-error-600 border border-none"
      type="text"
      loading={pending}
      htmlType="submit"
    >
      <IconArowSignOut
        width="17"
        height="16"
        viewBox="0 0 17 16"
        stroke="0"
        fill="var(--error-600)"
      />
      {t("log_out")}
    </CustomButton>
  );
};

export default LogoutButton;
