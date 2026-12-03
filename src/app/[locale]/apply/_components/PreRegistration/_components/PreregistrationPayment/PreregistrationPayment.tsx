import { USE_MOCK } from "@/configs/global";
import { setMockStatus } from "@/lib/mock/admissionsDemo";
import { useRouter } from "@/i18n/routing";
import useAlert from "@/hooks/useAlert/useAlert";
import React from "react";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconBankCard } from "@/app/_components/core/icons/icons";
import SingleVerticalItem from "@/app/_components/pageComponents/_shared/SingleVerticalItem/SingleVerticalItem";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";

const data = {
  fee: "40",
  discount: "10",
  tax: "3",
};

const PreregistrationPayment = ({ prev, requestId }: { prev: () => void; requestId: string | null }) => {
  const t = useTranslations();
  const router = useRouter();
  const { message } = useAlert();
  const [pending, setPending] = React.useState(false);

  const simulatePayment = async () => {
    if (!USE_MOCK || !requestId) return;
    setPending(true);
    try {
      await setMockStatus(Number(requestId), 4);
      message.success(t("demo_payment_complete"));
      router.replace("/profile");
    } catch (error) {
      message.error(error instanceof Error ? error.message : t("unknown_error"));
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="flex flex-col grow gap-6 md:gap-8 2xl:gap-10 md:p-4 2xl:p-6 bg-bg-0 rounded-3xl">
      {/* title */}
      <div className="flex items-center justify-stretch gap-2">
        <IconBankCard
          width="48"
          height="48"
          viewBox="0 0 48 48"
          style={{
            color: "var(--primary-500)",
          }}
        />
        <hr className="min-h-[54px] md:min-h-12 2xl:min-h-12 w-[1px] bg-text-300 " />
        <h5 className="text-text-50 text-lg md:text-xl 2xl:text-2xl">{t("payment")}</h5>
      </div>
      {/* Info */}
      <div className="flex flex-col gap-3 2xl:gap-4">
        <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl">
          {t("your_costs")}
        </h5>
        <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
          <SingleVerticalItem
            title="pre_registration_fee"
            value={data?.fee}
            icon={t("currency_unit")}
          />
          <SingleVerticalItem
            title="discount"
            value={data?.discount}
            icon={t("currency_unit")}
          />
          <SingleVerticalItem title="tax" value={data?.tax} icon={t("currency_unit")} />
        </div>
      </div>
      {/* buttons */}
      <div className="flex justify-between">
        <CustomButton
          icon={<LeftOrRightArrowIcon position="left" />}
          iconPosition="start"
          onClick={prev}
        >
          {t("back")}
        </CustomButton>
        <CustomButton
          icon={<LeftOrRightArrowIcon position="right" />}
          iconPosition="end"
          type="primary"
          loading={pending}
          disabled={USE_MOCK && !requestId}
          onClick={simulatePayment}
        >
          {t(USE_MOCK ? "demo_payment_button" : "pay_now")}
        </CustomButton>
      </div>
    </div>
  );
};

export default PreregistrationPayment;
