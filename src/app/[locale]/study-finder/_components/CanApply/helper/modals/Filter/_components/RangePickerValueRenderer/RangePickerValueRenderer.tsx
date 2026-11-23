import { useTranslations } from "next-intl";
import React from "react";
import { RangePickerValueRendererProps } from "./rangePickerValueRenderer.types";

const RangePickerValueRenderer = ({
  value,
  title,
  ...rest
}: RangePickerValueRendererProps) => {
  const t = useTranslations();
  return (
    <div className="flex flex-col bg-error gap-1" {...rest}>
      <h5 className="text-sm font-normal text-text-400">{title}</h5>
      <div className="flex justify-between items-center py-1 px-2 rounded-lg border border-neutral-500">
        <span className="text-text-placeholder text-sm font-normal">{value}</span>
        <span className="text-text-placeholder text-sm font-normal">
          {t("currency_unit")}
        </span>
      </div>
    </div>
  );
};

export default RangePickerValueRenderer;
