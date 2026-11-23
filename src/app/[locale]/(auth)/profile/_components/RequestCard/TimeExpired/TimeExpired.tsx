import { IconCheck } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";

const TimeExpired = () => {
    const t= useTranslations("")
  return (
    <section className="flex gap-2 justify-center">
      <h3 className="text-neutral-700 dark:text-neutral-300">{t("time_remaining")}</h3>
      <div className="flex items-center gap-1 px-1 text-error-500 bg-error-50 dark:bg-bg-1 border-2 border-solid border-error-500 rounded">
        <IconCheck
          width={14}
          height={15}
          fill="var(--error-600)"
          stroke="0"
          viewBox="0 0 14 14"
        />
        <h3>{t("expired")}</h3>
      </div>
    </section>
  );
};
export default TimeExpired;
