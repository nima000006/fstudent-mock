import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import TimePendingInterview from "../../TimePendingInterview/TimePendingInterview";
import TimingRemaining from "../../TimingRemaining/TimingRemaining";
import TimeExpired from "../../TimeExpired/TimeExpired";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { ShowAlertProfileProps } from "./showAlertProfileTypes";
import { useRouter } from "@/i18n/routing";
import CustomDrawer from "@/app/_components/core/antdComponents/CustomDrawer/CustomDrawer";
import { IconCross } from "@/app/_components/core/icons/icons";
import RequiredChangeDrawerContent from "../drawer/RequiredChangeDrawerContent/RequiredChangeDrawerContent";

const ShowAlertAndSubmitProfile = ({ data, status }: ShowAlertProfileProps) => {
  const [startTime, setStartTime] = useState(Date.now()); // ذخیره زمان شروع
  const [initialTime, setInitialTime] = useState(data?.timer); // مقدار اولیه تایمر از بک‌اند
  const [isExpired, setIsExpired] = useState(data?.isExpired || false); // برای بررسی زمان اتمام تایمر در قسمت عودت داده شده
  const [isDrawerOpen, setIsDrawerOpen] = useState({ isOpen: false, id: -1 });
  const t = useTranslations("");
  const router = useRouter();

  const remainingTime = initialTime - (Date.now() - startTime);

  // //? ================================ Effects ================================
  useEffect(() => {
    if (data?.timer) {
      setInitialTime(data.timer);
      setStartTime(Date.now()); // ثبت زمان جدید فقط هنگام دریافت از بک‌اند
    }
  }, [data?.timer]);

  useEffect(() => {
    if (remainingTime > 0) {
      const timeout = setTimeout(() => {
        setIsExpired(true);
      }, remainingTime); // تنظیم تایمر برای مدت باقی‌مانده

      return () => clearTimeout(timeout);
    } else {
      setIsExpired(true);
    }
  }, [remainingTime]);

  //* ================================ Util Functions ================================
  const completeApplicationBtnHandler = () => {
    router.push({
      pathname: "/apply",
      query: { id: data?.courseId, info: data?.requestId },
    });
  };

  const showRequiredHandler = () => {
    setIsDrawerOpen({ isOpen: true, id: -1 });
  };

  const closeDrawerHandler = () => {
    setIsDrawerOpen({ isOpen: false, id: -1 });
  };

  //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */

  if (data?.requestStatus === status?.completionPending) {
    return (
      <div className="flex flex-col gap-8">
        <CustomAlert
          type="warning"
          showIcon
          message={t("register_alert_title")}
          description={t("alert_desc_completion_pending")}
        />

        <CustomButton
          type="primary"
          className="w-full"
          onClick={completeApplicationBtnHandler}
        >
          {t("complete_application")}
        </CustomButton>
      </div>
    );
  }

  if (data?.requestStatus === status?.pending) {
    return (
      <CustomAlert
        type="info"
        showIcon
        message={t("request_status")}
        description={t("pending_alert_desc")}
        closable
      />
    );
  }
  if (data?.requestStatus === status?.pendingPayment) {
    return (
      <CustomAlert
        type="error"
        showIcon
        message={t("payment_required")}
        description={t("pending_payment_alert_desc")}
        rootClassName="profile-container"
        action={
          <CustomButton size="small" type="primary">
            {t("pay_now")}
          </CustomButton>
        }
      />
    );
  }

  if (data?.requestStatus === status?.returned) {
    return (
      <>
        {/* DRAWER FOR RETURN STATUS */}
        {isDrawerOpen && (
          <CustomDrawer
            onClose={closeDrawerHandler}
            open={isDrawerOpen?.isOpen}
            className="my-food-schedule-list-page-drawer"
            closeIcon={
              <IconCross
                width={24}
                height={24}
                fill="var(--text-50)"
                stroke="0"
                viewBox="0 0 24 24"
              />
            }
          >
            <RequiredChangeDrawerContent
              close={closeDrawerHandler}
              requestId={data?.requestId}
              requestStatus={data?.requestStatus}
              data={data?.reasonDto}
              activeEditBtn={isExpired}
            />
          </CustomDrawer>
        )}

        <div className="flex flex-col gap-8">
          <CustomAlert
            type="warning"
            showIcon
            message={t("changes_needed")}
            description={t("returned_alert_desc")}
            rootClassName="profile-container"
            action={
              <CustomButton type="text" size="small" onClick={showRequiredHandler}>
                {t("show_required_changes")}
              </CustomButton>
            }
          />

          {isExpired ? (
            <TimeExpired />
          ) : (
            <TimingRemaining
              requestStatus={data?.requestStatus}
              timer={remainingTime}
              requestId={data?.requestId}
              courseId={data?.courseId}
            />
          )}
        </div>
      </>
    );
  }

  if (data?.requestStatus === status?.reject) {
    return (
      <CustomAlert
        type="error"
        showIcon
        message={data?.reasonDto[0]?.title}
        description={data?.reasonDto[0]?.description}
      />
    );
  }

  if (data?.requestStatus === status?.accepted) {
    return (
      <div className="flex flex-col gap-8">
        <CustomAlert
          type="success"
          showIcon
          message={data?.reasonDto[0]?.title || t("congratulation")}
          description={data?.reasonDto[0]?.description || t("accepted_alert_desc")}
        />
        {data?.isExpired ? (
          <TimeExpired />
        ) : (
          <TimingRemaining
            requestStatus={data?.requestStatus}
            requestId={data?.requestId}
            timer={data?.timer}
          />
        )}
      </div>
    );
  }

  if (data?.requestStatus === status?.pendingInterview) {
    return (
      <section className="flex flex-col gap-4">
        <CustomAlert
          type="success"
          showIcon
          message={data?.reasonDto[0]?.title || t("great_news")}
          description={
            data?.reasonDto[0]?.description || t("pending_interview_success_alert_text")
          }
        />
        <CustomAlert
          type="warning"
          showIcon
          message={t("attention")}
          description={t("pending_interview_warning_alert_text")}
        />
        <TimePendingInterview data={data} url={data?.interviewUrl} />
      </section>
    );
  }

  return <></>;
};
export default ShowAlertAndSubmitProfile;
