import React from "react";
import { useTranslations } from "next-intl";
import { StudyFieldInfoItemProps } from "./studyFieldInfoItem.types";

const StudyFieldInfoItem = ({
  Icon,
  iconWidth = "32",
  stroke,
  title,
  value,
  isPrice = false,
}: StudyFieldInfoItemProps) => {
  const t = useTranslations();
  return (
    <div className="flex gap-2 items-center">
      <div className="flex justify-center items-center rounded-full p-4 w-[68px] h-[68px] min-w-[68px] min-h-[68px] bg-bg-3">
        <Icon
          width={iconWidth}
          height={iconWidth}
          viewBox={`0 0 ${iconWidth} ${iconWidth}`}
          style={{
            color: "var(--primary-500)",
          }}
          {...(stroke && { stroke: stroke, fill: "var(--primary-500)" })}
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-text-50 text-base font-medium">{title}</span>
        <span className="text-text-50 text-sm font-normal">
          {isPrice && t("currency_unit")} {value ? value : "-"}
        </span>
      </div>
    </div>
  );
};

export default StudyFieldInfoItem;
