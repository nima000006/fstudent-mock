import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useEffect } from "react";
import { safeImageSrc } from "@/lib/mock/mockAssets";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import {
  IconCalendarBlank,
  IconCircle,
  IconClockCountdown,
  IconDollarCircle,
  IconStudy,
} from "@/app/_components/core/icons/icons";
import { Link, useRouter } from "@/i18n/routing";
import StudyFieldInfoItem from "./_components/StudyFieldInfoItem/StudyFieldInfoItem";
import { useCourseDetail } from "@/app/[locale]/study-finder/_api/studyFinder";
import Div from "@/app/_components/core/Div/Div";
import useAlert from "@/hooks/useAlert/useAlert";
import dayjs from "dayjs";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";

const StudyFinderInfo = ({ id }: { id: string }) => {
  const t = useTranslations();
  const { message } = useAlert();
  const router = useRouter();
  const currentLang = "fa";
  const isPersian = currentLang === "fa";

  //? ================================  Api Calls ================================
  const { data: data, isFetching: isCourseDataLoading, isError } = useCourseDetail(id);

  useEffect(() => {
    if (isError) {
      message.error(t("not_found_the_desired_course"));
      router.push("/study-finder");
    }
    // Todo[nima]: I change dependency, need to test with data
  }, [isError]);

  return (
    <Div
      loading={isCourseDataLoading}
      className="flex flex-col gap-6 md:gap-8 2xl:gap-10"
    >
      {/* image and title */}
      <div className="flex flex-col gap-4 md:gap-5 2xl:gap-6">
        <Link href={"/study-finder"} className="w-full">
          <CustomButton
            icon={<LeftOrRightArrowIcon position="left" />}
            iconPosition="start"
            className="w-fit"
          >
            {t("back_to_study_finder")}
          </CustomButton>
        </Link>
        <Image
          unoptimized
          src={safeImageSrc(data?.branchMainImage)}
          width={1192}
          height={32}
          alt="picture"
          className="object-cover w-full h-[240px] md:h-[320px] rounded-lg"
        />
        <div className="flex flex-col gap-3 2xl:gap-4">
          <h3 className="text-text-50 text-xl md:text-2xl 2xl:text-[30px] font-bold">
            {data?.branchTitle}
          </h3>
          <div className="flex items-center gap-2">
            <Image
              unoptimized
              src={safeImageSrc(data?.branchCountryLogo)}
              width="32"
              height="32"
              alt="country"
              className="w-8 h-8 rounded-full"
            />
            <span className="text-text-50 text-base md:text-lg 2xl:text-xl font-bold ">
              {data?.branchProvinceRegionTitle} - {data?.branchCountryRegionTitle}
            </span>
          </div>
        </div>
      </div>
      {/* title */}
      <div className="flex flex-col gap-2">
        <h3 className="text-text-50 text-base md:text-lg 2xl:text-xl font-bold">
          {data?.fieldsTitle}
        </h3>
        <h3 className="text-text-50 text-base md:text-lg 2xl:text-xl font-bold">
          {data?.groupTitle}
        </h3>
        <h5 className="max-w-fit text-sm text-orange-500 font-normal rounded border border-surface-orange px-1">
          {isPersian
            ? `${t("degree")} ${data?.degreeTitle}`
            : `${data?.degreeTitle} ${t("degree")}`}
        </h5>
      </div>
      {/* description  */}
      <p className="text-text-200 text-base font-normal ">{data?.fieldDescription}</p>
      {/* Requirements */}
      <div className="flex flex-col gap-3 2xl:gap-16">
        <h5 className="text-lg md:text-xl 2xl:text-2xl text-text-50 font-bold">
          {t("requirements")}
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <StudyFieldInfoItem Icon={IconCircle} title={t("gpa")} value={data?.minGPA} />
          <StudyFieldInfoItem
            Icon={IconCircle}
            title={t("degree")}
            value={data?.minDegreeRequired}
          />
          <StudyFieldInfoItem
            Icon={IconCircle}
            title={t("level_of_language_proficiency")}
            value={data?.languageProficiency}
          />
          <StudyFieldInfoItem
            Icon={IconCircle}
            title={t("passport")}
            value={t("valid_passport")}
          />
          <StudyFieldInfoItem
            Icon={IconCircle}
            title={t("visa")}
            value={t("field_of_study_detail_visa_desc")}
          />
          <StudyFieldInfoItem
            Icon={IconCircle}
            title={t("saorg")}
            value={t("field_of_study_detail_saorg_desc")}
          />
        </div>
      </div>
      {/* Schedule */}
      <div className="flex flex-col gap-3 2xl:gap-16">
        <h5 className="text-lg md:text-xl 2xl:text-2xl text-text-50 font-bold">
          {t("schedule")}
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <StudyFieldInfoItem
            Icon={IconClockCountdown}
            stroke="0"
            iconWidth="24"
            title={t("application_deadline")}
            value={`${dayjs(data?.applicationStartDisplayDate)?.format("DD MMM YYYY")} - ${dayjs(data?.applicationEndDisplayDate)?.format("DD MMM YYYY")}`}
          />
          {/* //todo[Atefeh]:uncomment when api got ready */}
          {/* <StudyFieldInfoItem
            Icon={IconClockCountdown}
            stroke="0"
            iconWidth="24"
            title={t("application_review_period")}
            value={data?.application_review_period}
          /> */}
          <StudyFieldInfoItem
            Icon={IconClockCountdown}
            stroke="0"
            iconWidth="24"
            title={t("pre_registration_period")}
            value={`${dayjs(data?.applicationStartPreRegistrationDate)?.format("DD MMM YYYY")} - ${dayjs(data?.applicationEndPreRegistrationDate)?.format("DD MMM YYYY")}`}
          />
          <StudyFieldInfoItem
            Icon={IconClockCountdown}
            iconWidth="24"
            stroke="0"
            title={t("university_registration_period")}
            value={`${dayjs(data?.applicationStartRegistrationDate)?.format("DD MMM YYYY")} - ${dayjs(data?.applicationEndRegistrationDate)?.format("DD MMM YYYY")}`}
          />
          <StudyFieldInfoItem
            Icon={IconCalendarBlank}
            stroke="0"
            iconWidth="32"
            title={t("duration")}
            value={`${data?.duration?.toString()} ${t("years")} `}
          />
          <StudyFieldInfoItem
            Icon={IconStudy}
            iconWidth="51"
            title={t("semester")}
            value={data?.semesterTitle}
          />
        </div>
      </div>
      {/* Costs */}
      <div className="flex flex-col gap-3 2xl:gap-16">
        <h5 className="text-lg md:text-xl 2xl:text-2xl text-text-50 font-bold">
          {t("costs")}
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {/* //todo[Atefeh]:uncomment when decision about it */}
          {/* <StudyFieldInfoItem
            Icon={IconDollarCircle}
            iconWidth="35"
            title={t("estimated_cost_of_living")}
            value={data?.estimated_cost_of_living}
            isPrice
          /> */}
          <StudyFieldInfoItem
            Icon={IconDollarCircle}
            iconWidth="35"
            title={t("tuition_fee_per_semester")}
            value={data?.tuitionFee?.toString()}
            isPrice
          />
          <StudyFieldInfoItem
            Icon={IconDollarCircle}
            iconWidth="35"
            title={t("application")}
            value={data?.applicationFee?.toString()}
            isPrice
          />
          <StudyFieldInfoItem
            Icon={IconDollarCircle}
            iconWidth="35"
            title={t("document_translation")}
            value={data?.translationFee?.toString()}
            isPrice
          />
          <StudyFieldInfoItem
            Icon={IconDollarCircle}
            iconWidth="35"
            title={t("pre_registration")}
            value={data?.preRegistrationFee?.toString()}
            isPrice
          />
          <StudyFieldInfoItem
            Icon={IconDollarCircle}
            iconWidth="35"
            title={t("registration")}
            value={data?.registrationFee?.toString()}
            isPrice
          />
        </div>
      </div>
      <Link href={`/apply?id=${data?.id}`}>
        <CustomButton type="primary" className="w-full">
          {t("apply")}
        </CustomButton>
      </Link>
    </Div>
  );
};

export default StudyFinderInfo;
