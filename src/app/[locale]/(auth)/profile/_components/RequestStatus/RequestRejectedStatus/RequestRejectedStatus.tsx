import { IconCross } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";

const RequestRejectedStatus = () => {
  const t = useTranslations("");
  return (
    <section className="flex items-center px-1 bg-error-50 dark:bg-bg-1 text-error-500 border-2 border-solid border-error-500 rounded">
      <IconCross fill="var(--error-500)" stroke="0" viewBox="0 0 24 24" />
      <h3>{t("rejected")}</h3>
    </section>
  );
};
export default RequestRejectedStatus;
