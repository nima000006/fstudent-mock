import React from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { LimitText } from "@/utils/global/globalUtil";
import { safeImageSrc } from "@/lib/mock/mockAssets";
import { ViewOnMap } from "../viewOnMap";
import { IconMap } from "../icons/icons";
import { BranchCardProps } from "./branchcard.types";

export const BranchCard = ({ data }: BranchCardProps) => {
  const t = useTranslations();

  return (
    <section className="min-w-[210px] flex p-4 flex-col gap-6 flex-grow flex-shrink-0 basis-0 rounded-2xl justify-between">
      <Image
        unoptimized
        src={safeImageSrc(data?.mainImage)}
        alt={data?.title || "branch"}
        width={254}
        height={174}
        className="object-cover w-full  rounded-2xl h-52"
      />
      <aside className="flex flex-col gap-1">
        <h5 className="text-text-50 text-base">{data?.title}</h5>
        <p className="text-text-300 text-sm">{LimitText(data?.description, 72)}</p>
      </aside>
      <aside className="flex flex-col gap-1">
        <div className="flex items-center gap-1">
          <IconMap
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--text-300)"
            stroke="0"
          />
          <h5 className="text-text-300 text-sm">{t("location")}</h5>
        </div>
        <p className="text-xs text-text-50">
          <span>{data?.regionCountryTitle}</span>,<span>{data?.regionProvinceTitle}</span>
        </p>
      </aside>
      <aside className="flex flex-col gap-1">
        <h5 className="text-text-300 text-sm"># {t("no_of_students")} </h5>
        <p className="text-xs text-text-50">{data?.students ? data?.students : "-"}</p>
      </aside>
      <ViewOnMap lat={data?.latitude?.toString()} lng={data?.longitude?.toString()} />
    </section>
  );
};
