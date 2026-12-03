"use client";
import { USE_MOCK } from "@/configs/global";
import React, { useEffect, useState } from "react";
import { Form } from "antd";
import { useTranslations } from "next-intl";
import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import { IconGraduationCap } from "@/app/_components/core/icons/icons";
import SingleVerticalItem from "@/app/_components/pageComponents/_shared/SingleVerticalItem/SingleVerticalItem";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import {
  useAllDegree,
  useApplyAllCountries,
  useApplyAllNationalities,
  useApplyingForFollowingId,
  useApplySendInfoFirstStepFirstPage,
  useGetFieldsById,
} from "./_api/AcademicInfo";
import Div from "@/app/_components/core/Div/Div";
import { NetworkError } from "@/types/http-errors.interface";
import { sleep } from "@/app/_components/pageComponents/Home/Branches/_api/homeBranches";
import { useRouter } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { useGetPreview } from "../Overview/_api/applyStepOverview";
import {
  AllCountryResponse,
  AllDegreeResponse,
  FieldsOfStudy,
  FormType,
} from "./_api/AcademicInfoApi.types";
import { selectDefaultValueGenerator } from "@/app/_components/core/antdComponents/CustomSelect/util/selectUtil";
import useAlert from "@/hooks/useAlert/useAlert";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";

const AcademicInfo = ({ next }: { next: () => void }) => {
  const t = useTranslations();
  const router = useRouter();
  const params = useSearchParams();
  const { message } = useAlert();
  const [isSelectDegreeOpen, setIsSelectDegreeOpen] = useState(false);
  // const [isSelectFieldOpen, setIsSelectFieldOpen] = useState(false);
  const [isSelectCountriesOpen, setIsSelectCountriesOpen] = useState(false);
  const [isSelectNationalitiesOpen, setIsSelectNationalitiesOpen] = useState(false);
  const [isDiploma, setIsDiploma] = useState(false);
  const [degreeNo, setDegreeNo] = useState<string>();
  const [isCountryOfStudyIran, setIsCountryOfStudyIran] = useState(false);
  const [isIdentificationNumberEnabled, setIsIdentificationNumberEnabled] =
    useState(false);
  const [form] = Form.useForm<FormType>();

  const id = params.get("id") ?? (USE_MOCK ? "1001" : null);
  const infoId = params.get("info");

  //? ================================  Api Calls ================================

  // GET PREVIEW
  const { data, isFetching, isSuccess } = useGetPreview({
    id: infoId as string,
  });

  //get
  const { data: applyingForFollowingData, isFetching: applyingForFollowingLoading } =
    useApplyingForFollowingId(id);

  //get degree
  const {
    data: degree,
    isFetching: degreeLoading,
    isSuccess: isDegreeSuccess,
  } = useAllDegree(isSelectDegreeOpen);

  // get fields by id
  const {
    data: fieldsDataById,
    isFetching: isFieldsDataByIdFetching,
    isSuccess: isFieldsDataByIdSuccess,
  } = useGetFieldsById(degreeNo);

  // get countries
  const {
    data: countries,
    isFetching: countriesLoading,
    isSuccess: isCountriesSuccess,
  } = useApplyAllCountries(isSelectCountriesOpen);

  // get nationalities
  const {
    data: nationalities,
    isFetching: nationalitiesLoading,
    isSuccess: isNationalitiesSuccess,
  } = useApplyAllNationalities(isSelectNationalitiesOpen);

  // send info
  const { isPending, submit } = useApplySendInfoFirstStepFirstPage({
    onSuccess: onSuccess,
    onError: onError,
  });

  //? ================================ Effects ================================

  useEffect(() => {
    if (isSuccess && data && infoId) {
      setIsIdentificationNumberEnabled(data?.countryOfResidenceRequestId === (USE_MOCK ? 10 : 103));
      setIsCountryOfStudyIran(data?.countryRequestId === (USE_MOCK ? 10 : 103));
      setIsDiploma(data?.degreeRequestId === 1);
      setDegreeNo(data?.degreeRequestId?.toString());

      form?.setFieldsValue({
        citizenship: selectDefaultValueGenerator({
          id: data?.citizenshipRequestId,
          title: data?.citizenshipRequest,
        }) as any,
        country: selectDefaultValueGenerator({
          id: data?.countryRequestId,
          title: data?.countryRequest,
        }) as any,
        degree: selectDefaultValueGenerator({
          id: data?.degreeRequestId,
          title: data?.degreeRequest,
        }) as any,
        field: selectDefaultValueGenerator({
          id: data?.fieldRequestId,
          title: data?.fieldRequest,
        }) as any,
        diplomaGpa: data?.iranianGpa?.toString(),
        gpa: data?.gpaRequest?.toString(),
        issuingInstitution: data?.issuingInstitutionRequest,
        passportNumber: data?.passportNumberRequest,
        countryResidence: selectDefaultValueGenerator({
          id: data?.countryOfResidenceRequestId,
          title: data?.countryOfResidenceRequest,
        }) as any,
        identificationNumber: data?.identificationNumber,
      });
    }
  }, [isFetching, isSuccess, infoId]);

  //!TODO[NIMA]: temporarily removed. Redirecting to /study-finder if isError true, but isError in wrong case stay true
  // PREVIEW ERROR
  // useEffect(() => {
  //   if (isError) {
  //     if (error?.message) {
  //       message.error(t("no_data"));
  //       router.push("/study-finder");
  //     }
  //   }
  // }, [isError]);

  // // COURSE DETAIL ERROR
  // useEffect(() => {
  //   if (isCourseDetailError) {
  //     if (courseDetailError?.message) {
  //       message.error(t("no_data"));
  //       router.push("/study-finder");
  //     }
  //   }
  // }, [isCourseDetailError]);

  //* ================================ Util Functions ================================

  // on Success
  function onSuccess(response: number) {
    router.replace({ pathname: "/apply", query: { id, info: response } });
    next();
  }
  // onError
  function onError(error: NetworkError) {
    if (error?.status === 428) {
      message.info(t("complete_identity_info-first"), 10);
      message.warning(t("you_are_getting_redirected_to_completing_profile"), 10);
      sleep(4000);
      router.push("/identity-info");
      return;
    }

    message.error(error.message);
  }

  // next handler
  const nextClickHandler = () => {
    form?.validateFields().then((values) => {
      if (id) {
        submit({
          citizenship: values?.citizenship?.code,
          countryReceivingDegree: values?.country?.item?.id,
          courseId: +id, //static
          gpa: +values?.gpa,
          ...((values?.identificationNumber && {
            identificationNumber: values?.identificationNumber,
          }) as any),
          //  ?? false, // static
          issuingInstitution: values?.issuingInstitution,
          lastDegree: values?.degree?.code,
          lastField: values?.field?.code,
          ...(values?.diplomaGpa && { officialIranGPA: values?.diplomaGpa }),
          // officialIranGPA: values?.diplomaGpa ?? false, // static
          passportNo: values?.passportNumber,
          residenceRegion: values?.countryResidence?.item?.id,
          ...(infoId && { id: infoId }),
        });
      } else {
        message.error(t("unknown_error"));
      }
    });
  };

  return (
    <Form layout="vertical" form={form} className="w-full">
      <div className="flex flex-col grow gap-6 md:gap-8 2xl:gap-10 md:p-4 2xl:p-6 bg-bg-0 rounded-3xl">
        {/* title */}
        <div className="flex items-center gap-2">
          <IconGraduationCap
            width="48"
            height="48"
            viewBox="0 0 16 16"
            fill="var(--primary-500)"
            stroke="0"
          />
          <hr className="min-h-[60px] 2xl:min-h-12 w-[1px] bg-text-300 " />
          <h5 className="text-text-50 text-lg md:text-xl 2xl:text-2xl font-bold">
            {t("academic_residential_information")}
          </h5>
        </div>
        {/* You are applying for following  */}
        <Div
          className="flex flex-col gap-3 2xl:gap-4"
          loading={applyingForFollowingLoading}
        >
          <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl font-bold">
            {t("you_are_applying_for_following")}
          </h5>
          <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
            <SingleVerticalItem
              title="degree"
              value={applyingForFollowingData?.degreeTitle}
            />
            <SingleVerticalItem
              title="field_of_study"
              value={applyingForFollowingData?.fieldsTitle}
            />
            <SingleVerticalItem
              title="branch"
              value={applyingForFollowingData?.branchTitle}
            />
            <SingleVerticalItem
              title="academic_semester"
              value={applyingForFollowingData?.semesterTitle}
            />
          </div>
        </Div>
        {/* Please consider! */}
        <CustomAlert
          message={t("please_consider")}
          description={t("apply_consider_alert_description")}
          showIcon
          type="warning"
          closeIcon
        />
        {/* Your Academic Information */}
        <div className="flex flex-col gap-3 2xl:gap-4">
          <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl font-bold">
            {t("your_academic_information")}
          </h5>
          <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
            <CustomSelect
              name="degree"
              label={t("degree")}
              placeholder={t("select_your_degree")}
              isLoading={degreeLoading}
              rules={[CUSTOM_REQUIRED_RULE(t("please_select_your-level_of_education"))]}
              options={degree?.map((item: AllDegreeResponse) => {
                return { title: item?.title, id: item?.id };
              })}
              onDropdownVisibleChange={(open) => setIsSelectDegreeOpen(open)}
              notFoundContent={!isDegreeSuccess ? <div>{t("loading")}</div> : undefined}
              onChange={(value) => {
                setIsDiploma(value === "1");
                setDegreeNo(value as string);
                form.setFieldValue("field", undefined);
              }}
              form={form}
            />
            <CustomSelect
              name="field"
              label={t("field_of_study")}
              placeholder={t("select_your_preferred_field_of_study")}
              isLoading={isFieldsDataByIdFetching}
              rules={[CUSTOM_REQUIRED_RULE(t("please_select_your_field_of_study"))]}
              options={fieldsDataById?.map((item: FieldsOfStudy) => {
                return {
                  title: item?.title,
                  id: item?.id,
                };
              })}
              // onDropdownVisibleChange={(open) => setIsSelectFieldOpen(open)}
              notFoundContent={
                !isFieldsDataByIdSuccess && degreeNo ? (
                  <div>{t("loading")}</div>
                ) : undefined
              }
              form={form}
            />
            <CustomSelect
              name="country"
              form={form}
              label={t("country_of_study")}
              placeholder={t("select_your_country_of_study")}
              isLoading={countriesLoading}
              rules={[
                CUSTOM_REQUIRED_RULE(t("please_select_the_country_where_you_studied")),
              ]}
              options={countries?.map((item: AllCountryResponse) => {
                return { title: item?.title, value: item?.countryCode, id: item?.id };
              })}
              onDropdownVisibleChange={(open) => setIsSelectCountriesOpen(open)}
              notFoundContent={
                !isCountriesSuccess ? <div>{t("loading")}</div> : undefined
              }
              onChange={(value) => {
                setIsCountryOfStudyIran(value === (USE_MOCK ? "10" : "103"));
              }}
            />
            <CustomInput
              name="gpa"
              label={t("gpa")}
              rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_gpa"))]}
              placeholder={t("enter_your_overall_GPA")}
            />
            {isDiploma && isCountryOfStudyIran && (
              <CustomInput
                name="diplomaGpa"
                label={t("final_written_gpa_diploma")}
                rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_gpa_diploma"))]}
                placeholder={t("enter_your_gpa_diploma")}
              />
            )}
            <CustomInput
              name="issuingInstitution"
              label={t("issuing_institution")}
              rules={[CUSTOM_REQUIRED_RULE(t("please_enter_the_institution"))]}
              placeholder={t("enter_your_issuing_institution")}
            />
          </div>
        </div>
        {/* Citizenship & residence */}
        <div className="flex flex-col gap-3 2xl:gap-4">
          <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl font-bold">
            {t("citizenship_residence")}
          </h5>
          <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
            <CustomSelect
              name="citizenship"
              label={t("citizenship")}
              placeholder={t("select_your_citizenship")}
              rules={[CUSTOM_REQUIRED_RULE(t("please_select_your_citizenship"))]}
              options={nationalities?.map((item) => {
                return { title: item?.title, id: item?.id };
              })}
              form={form}
              isLoading={nationalitiesLoading}
              onDropdownVisibleChange={(open) => setIsSelectNationalitiesOpen(open)}
              notFoundContent={
                !isNationalitiesSuccess ? <div>{t("loading")}</div> : undefined
              }
            />
            <CustomSelect
              name="countryResidence"
              form={form}
              label={t("country_of_residence")}
              placeholder={t("select_your_country_of_residence")}
              rules={[
                CUSTOM_REQUIRED_RULE(t("please_specify_your_country_of_residence")),
              ]}
              options={countries?.map((item: any) => {
                return { title: item?.title, value: item?.countryCode, id: item?.id };
              })}
              onDropdownVisibleChange={(open) => setIsSelectCountriesOpen(open)}
              onChange={(value) => {
                setIsIdentificationNumberEnabled(value === (USE_MOCK ? "10" : "103"));
              }}
              isLoading={countriesLoading}
              // notFoundContent={!isCountryResidenceSuccess ? <div>{t("loading")}</div> : undefined}
            />
            <CustomInput
              name="passportNumber"
              label={t("passport_number")}
              rules={[CUSTOM_REQUIRED_RULE(t("please_enter_your_passport_number"))]}
              placeholder={t("enter_your_passport_number")}
            />
            {isIdentificationNumberEnabled && (
              <CustomInput
                name="identificationNumber"
                label={t("identification_number")}
                // rules={[
                //   CUSTOM_REQUIRED_RULE(t("please_enter_your_identification_number")),
                // ]}
                placeholder={t("enter_your_identification_number")}
              />
            )}
          </div>
        </div>
        {/* buttons */}
        <div className="flex justify-between">
          <CustomButton
            icon={<LeftOrRightArrowIcon position="left" />}
            iconPosition="start"
            disabled
          >
            {t("back")}
          </CustomButton>
          <CustomButton
            icon={<LeftOrRightArrowIcon position="right" />}
            iconPosition="end"
            onClick={nextClickHandler}
            loading={isPending}
            type="primary"
          >
            {t("next_step")}
          </CustomButton>
        </div>
      </div>
    </Form>
  );
};

export default AcademicInfo;
