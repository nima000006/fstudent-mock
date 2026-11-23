import { IconArrowsLeftRight } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";

const RequestReturnedStatus = () => {
  const t = useTranslations("");
  return (
      <section className="flex items-center gap-1 px-1 text-warning-500 bg-warning-50 dark:bg-bg-1 border-2 border-solid border-warning-500 rounded">
        <IconArrowsLeftRight
          width={14}
          height={15}
          fill="var(--warning-500)"
          stroke="0"
          viewBox="0 0 14 14"
        />
        <h3>{t("returned")}</h3>
      </section>
    );
};
export default RequestReturnedStatus;
