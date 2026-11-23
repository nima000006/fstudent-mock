import { Statistic } from "antd";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconClockCountdown } from "@/app/_components/core/icons/icons";
import { TimingRemainingProps } from "./timingRemaining.types";
import { useRouter } from "@/i18n/routing";

// enum
const status = {
  returned: 2,
  accepted: 6,
};

const TimingRemaining = ({
  requestStatus,
  timer,
  requestId,
  courseId,
}: TimingRemainingProps) => {
  const t = useTranslations("");
  const { Countdown } = Statistic;
  const router = useRouter();

  //* ================================ Util Functions ================================
  const editNowHandler = () => {
    if (requestStatus === 2) {
      return router.push({
        pathname: "/apply",
        query: { id: courseId, info: requestId },
      });
    } else if (requestStatus === 10) {
      return router.push({
        pathname: "/apply",
        query: { id: courseId, info: requestId, step: 2 },
      });
    } else {
      return router.push({ pathname: "/profile" });
    }
  };

  const preRegistrationHandler = () => {
    router.push({ pathname: "/apply", query: { step: 2, requestId: requestId } });
  };

  //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
  return (
    <section className="grid gap-4 grid-cols-1  lg:grid-cols-2">
      <div className="flex gap-2 items-center col-span-1 ">
        <h3 className=" text-neutral-700 dark:text-neutral-300">{t("time_remaining")}</h3>
        <Countdown value={Date.now() + timer} />
        <IconClockCountdown width="24" height="24" viewBox="0 0 24 24" />
      </div>

      {requestStatus === status?.accepted ? (
        <CustomButton
          type="primary"
          className="col-span-1"
          onClick={preRegistrationHandler}
        >
          {t("pre_registration")}
        </CustomButton>
      ) : requestStatus === status?.returned ? (
        <CustomButton
          type="primary"
          className="col-span-1 w-full"
          onClick={editNowHandler}
        >
          {t("edit_now")}
        </CustomButton>
      ) : (
        ""
      )}
    </section>
  );
};
export default TimingRemaining;
