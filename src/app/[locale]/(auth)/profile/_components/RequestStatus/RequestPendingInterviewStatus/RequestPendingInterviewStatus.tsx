import { IconClockCounterClockwise } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";

const RequestPendingInterviewStatus = () => {
  const t = useTranslations("");
  return (
      <section className="flex items-center gap-1 px-1 text-blue-500 bg-blue-50 dark:bg-bg-1 border-2 border-solid border-blue-500 rounded">
        <IconClockCounterClockwise
          width={14}
          height={15}
          fill="var(--blue-500)"
          stroke="0"
          viewBox="0 0 14 15"
        />
        <h3>{t("pending_interview")}</h3>
      </section>
    );
};
export default RequestPendingInterviewStatus;
