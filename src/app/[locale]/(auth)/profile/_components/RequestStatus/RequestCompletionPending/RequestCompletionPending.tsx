import { IconClockCounterClockwise } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";

const RequestCompletionPending = () => {
    const t = useTranslations("");
    return (
      <section className="flex items-center gap-1 px-1 border-2 border-solid border-bg-3 rounded">
        <IconClockCounterClockwise
          width={14}
          height={15}
          fill="var(--text-50)"
          stroke="0"
          viewBox="0 0 14 15"
        />
        <h3>{t("completion_pending")}</h3>
      </section>
    );
  };
  export default RequestCompletionPending;
  