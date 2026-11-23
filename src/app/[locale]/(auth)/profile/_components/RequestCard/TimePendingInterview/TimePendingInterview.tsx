import { useEffect, useState } from "react";
import { Statistic } from "antd";
import { useTranslations } from "next-intl";
import dayjs from "dayjs";
import { IconCalendar, IconClockCountdown } from "@/app/_components/core/icons/icons";
import FieldBox from "../FieldBox/FieldBox";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { TimePendingInterviewProps } from "./timePendingInterview.types";

const TimePendingInterview = ({ data, url }: TimePendingInterviewProps) => {
  const t = useTranslations("");
 

  const [isJoinButtonDisabled, setIsJoinButtonDisabled] = useState(true);

  const { Countdown } = Statistic;

  //* ================================ Util Functions ================================
  const joinInterviewHandler = () => {
    window.open(url, "_blank");
  };

  useEffect(() => {
    if (data?.activeLink) {
      setIsJoinButtonDisabled(false);
    }
  }, [data?.activeLink]);

  //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
  return (
    <section className="flex flex-col gap-8">
      <div className=" flex flex-col md:flex-row md:justify-between">
        {/* calendar */}
        <FieldBox
          icon={<IconCalendar viewBox="0 0 16 17" fill="var(--text-50)" stroke="0" />}
          title={t("date_and_time_of_interview")}
          data={dayjs(data?.interviewStartDate).format("YYYY/MM/DD HH:mm:ss")}
        />

        {/* time remaining */}
        <div className="flex gap-2 items-center col-span-1">
          <h3 className=" text-neutral-700 dark:text-neutral-300">
            {t("time_remaining")}
          </h3>
          <Countdown
            value={Date.now() + data?.timer}
            onFinish={() => setIsJoinButtonDisabled(false)}
          />
          <IconClockCountdown width="24" height="24" viewBox="0 0 24 24" />
        </div>
      </div>

      {/* button */}
      <CustomButton
        type="primary"
        onClick={joinInterviewHandler}
        disabled={isJoinButtonDisabled}
      >
        {t("join_the_interview")}
      </CustomButton>
    </section>
  );
};
export default TimePendingInterview;
