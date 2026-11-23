import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Modal } from "antd";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import useAlert from "@/hooks/useAlert/useAlert";
import { ApplyNowModalProps } from "./applyNowModal.types";
import "./_applyNowModal.css";

const ApplyNowModal = ({ onClose, open, data }: ApplyNowModalProps) => {
  const { message } = useAlert();
  const router = useRouter();

  const { status } = useSession();
  const isAuthenticated = status === "authenticated";

  const t = useTranslations();

  const Items = [
    {
      id: 1,
      title: t("degree"),
      value: data?.degreeTitle,
    },
    {
      id: 2,
      title: t("field_of_study"),
      value: data?.filedTitle,
    },
    {
      id: 3,
      title: t("branch"),
      value: data?.branchTitle,
    },
    {
      id: 4,
      title: t("semester"),
      value: data?.semesterTitle,
    },
  ];

  //* ================================ Util Functions ================================
  const applyHandler = () => {
    if (isAuthenticated) {
      router.push(`/apply?id=${data?.courseId}`);
      onClose();
    } else {
      message.error(t("study_finder_apply_not_login_error_msg"));
      onClose();
    }
  };

  return (
    <Modal
      open={open}
      title={t("you_are_applying_for_the_following")}
      onCancel={onClose}
      footer={[
        <CustomButton type="primary" className="w-full" key={1} onClick={applyHandler}>
          {t("apply_now")}
        </CustomButton>,
      ]}
      rootClassName="apply-now-modal"
    >
      <div className="grid grid-cols-1 md:grid-cols-2  gap-y-2 gap-x-3 2xl:gap-4 py-2 md:py-3 2xl:py-4">
        {Items?.map((item) => (
          <div key={item.id} className="flex flex-col gap-1">
            <h5 className="text-sm text-text-400">{item.title}</h5>
            <span className="border rounded-lg border-neutral-500 py-1 px-2 text-sm text-text-50">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default ApplyNowModal;
