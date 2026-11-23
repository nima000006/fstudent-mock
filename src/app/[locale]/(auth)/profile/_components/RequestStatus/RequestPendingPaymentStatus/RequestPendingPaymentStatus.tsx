import { IconMoney } from "@/app/_components/core/icons/icons";
import { useTranslations } from "next-intl";

const RequestPendingPaymentStatus = () => {
  const t = useTranslations("");
  return (
    <section className="flex items-center gap-1 px-1 bg-orange-50 dark:bg-bg-1 text-orange-500 border-2 border-solid border-orange-500 rounded">
      <IconMoney fill="var(--orange-500)" stroke="0" viewBox="0 0 14 15" />
      <h3>{t("pending_payment")}</h3>
    </section>
  );
};
export default RequestPendingPaymentStatus;
