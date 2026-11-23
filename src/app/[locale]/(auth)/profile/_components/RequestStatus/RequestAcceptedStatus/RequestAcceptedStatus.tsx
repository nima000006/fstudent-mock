import { IconCheck } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";

const RequestAcceptedStatus = () => {
    const t = useTranslations("");
    return (
        <section className="flex items-center gap-1 px-1 text-success-500 bg-blue-50 dark:bg-bg-1 border-2 border-solid border-success-500 rounded">
          <IconCheck
            width={14}
            height={15}
            fill="var(--success-500)"
            stroke="0"
            viewBox="0 0 14 14"
          />
          <h3>{t("accepted")}</h3>
        </section>
      );
  };
  export default RequestAcceptedStatus;
  