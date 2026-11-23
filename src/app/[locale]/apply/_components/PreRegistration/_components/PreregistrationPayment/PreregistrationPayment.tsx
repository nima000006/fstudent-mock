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

const PreregistrationPayment = ({ prev }: { prev: () => void }) => {
  const t = useTranslations();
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
        >
          {t("pay_now")}
        </CustomButton>
      </div>
    </div>
  );
};

export default PreregistrationPayment;
