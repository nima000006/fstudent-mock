import React, { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { safeImageSrc } from "@/lib/mock/mockAssets";
import { Link } from "@/i18n/routing";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import {
  IconCalendar,
  IconCertificate,
  IconClockCountdown,
  IconMap,
  IconStudent,
} from "@/app/_components/core/icons/icons";
import ApplyNowModal from "./helper/modals/ApplyNow/ApplyNowModal";
import { ViewOnMap } from "@/app/_components/core/viewOnMap";
import { CoursesByCourseAdvanceFilterType } from "@/app/[locale]/study-finder/_api/studyFinder.types";

const dateFormatter = (dateString: string) => {
  if (!dateString) {
    return "-";
  } else {
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "long",
      year: "numeric",
    };

    const date: Date = new Date(dateString);

    return date.toLocaleDateString("en-GB", options);
  }
};

const StudyFinderCard = ({
  data,
  from,
}: {
  data: CoursesByCourseAdvanceFilterType;
  from?: string;
}) => {
  const [isApplyModalOpen, setIsFilterModalOpen] = useState({
    isOpen: false,
    id: -1,
  });
  const t = useTranslations();

  //* ================================ Util Functions ================================
  const openApplyModalHandler = (id: number) => {
    setIsFilterModalOpen({ isOpen: true, id });
  };

  const closeApplyModalHandler = () => {
    setIsFilterModalOpen({ isOpen: false, id: -1 });
  };

  return (
    <>
      {isApplyModalOpen.isOpen && (
        <ApplyNowModal
          open={isApplyModalOpen.isOpen}
          onClose={closeApplyModalHandler}
          data={data}
        />
      )}
      <div className="flex flex-col gap-4 md:gap-5 2xl:gap-6 p-4 h-full">
        {from !== "studyFinder" && (
          <span className="w-full text-[12px] text-center rounded bg-surface-blue border border-blue-500 text-blue-500">
            {t("promoted")}
          </span>
        )}
        <Image
          unoptimized
          src={safeImageSrc(data?.branchMainImage)}
          width={248}
          height={174}
          alt={data?.branchTitle || "branch"}
          className="object-cover w-full rounded-lg h-52"
        />
        {/* info */}
        <div className="flex flex-col gap-3 2xl:gap-4">
          <h5 className="text-base md:text-lg 2xl:text-xl text-text-50 font-bold">
            {data?.branchTitle}
          </h5>
          <div>
            <div className="flex items-center gap-1 mb-1">
              <IconStudent
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="var(--text-400)"
                stroke="0"
              />
              <span className="text-sm text-text-400">{t("field_of_study")}:</span>
            </div>
            <h5 className="text-base md:text-lg 2xl:text-xl text-text-50 font-medium mb-2">
              {data?.filedTitle}
            </h5>
            <div className="flex items-center gap-1 mb-1">
              <IconCertificate
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="var(--text-400)"
                stroke="0"
              />
              <span className="text-sm text-text-400">{t("degree")}:</span>
            </div>
            <h5 className="max-w-fit text-base md:text-lg 2xl:text-xl text-orange-500 font-medium rounded border border-surface-orange px-1">
              {data?.degreeTitle}
            </h5>
          </div>
          <hr className="border-bg-2 h-[1px]" />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="flex items-center gap-1 mb-1">
                <IconClockCountdown
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="var(--text-400)"
                  stroke="0"
                />
                <span className="text-sm text-text-400">{t("deadline")}:</span>
              </div>
              <h5 className="text-base text-text-50 font-medium mb-2">
                {dateFormatter(data?.applicationStartDate)} -{" "}
                {dateFormatter(data?.applicationEndDate)}
              </h5>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                <IconCalendar
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="var(--text-400)"
                  stroke="0"
                />
                <span className="text-sm text-text-400">{t("duration")}:</span>
              </div>
              <h5 className="text-base text-text-50 font-medium mb-2">
                {data?.duration} {t("years")}
              </h5>
            </div>
            <div>
              <span className="text-sm text-text-400">{t("tuition_fee")}:</span>
              <h5 className="text-base text-text-50 font-medium mb-2">
                {data?.currency} {data?.tuitionFee}
              </h5>
            </div>
            <div>
              <span className="text-sm text-text-400">{t("application_fee")}:</span>
              <h5 className="text-base text-text-50 font-medium mb-2">
                {" "}
                {data?.currency} {data?.applicationFee}
              </h5>
            </div>
            <div className="flex gap-2 items-center col-start-1 col-end-3">
              <Image
                unoptimized
                src={safeImageSrc(data?.countryLogo)}
                width="32"
                height="33"
                className="rounded-full size-8"
                alt={data?.countryRegionTitle || "country"}
              />
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <IconMap
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="var(--text-400)"
                    stroke="0"
                  />
                  <span className="text-sm text-text-400">{t("location")}</span>
                </div>
                <h5 className="text-[12px] text-text-50 font-normal">
                  {data?.countryRegionTitle} - {data?.provinceRegionTitle}
                </h5>
              </div>
            </div>
          </div>
        </div>
        {/* actions */}
        <div className="flex flex-col gap-3 2xl:gap-4 mt-auto">
          <div className="flex gap-2 w-full">
            <Link
              href={
                data?.courseId ? `/study-finder/detail/${data.courseId}` : "/study-finder"
              }
              className="w-full"
            >
              {" "}
              <CustomButton className="w-full">{t("view_more")}</CustomButton>
            </Link>
            <ViewOnMap
              btnClassNames="w-full"
              lat={data?.provinceLatitude?.toString()}
              lng={data?.provinceLongitude?.toString()}
            />
            {/* <CustomButton
              className="w-1/2"
              icon={
                <IconMap
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="var(--text-400)"
                  stroke="0"
                />
              }
              iconPosition="end"
            >
              {t("view_on_map")}
            </CustomButton> */}
          </div>
          <CustomButton
            type="primary"
            className="bg-primary-600"
            onClick={() => openApplyModalHandler(1)}
          >
            {t("apply_now")}
          </CustomButton>
        </div>
      </div>
    </>
  );
};

export default StudyFinderCard;
