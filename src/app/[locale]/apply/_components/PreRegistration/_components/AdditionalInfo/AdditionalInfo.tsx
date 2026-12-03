import React, { useEffect, useState } from "react";
import { Form } from "antd";
import { useTranslations } from "next-intl";
import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import CustomTextArea from "@/app/_components/core/antdComponents/CustomTextArea/CustomTextArea";
import { IconInfo } from "@/app/_components/core/icons/icons";
import SingleVerticalItem from "@/app/_components/pageComponents/_shared/SingleVerticalItem/SingleVerticalItem";
import { REQUIRED_RULE } from "@/lib/validationSchema";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";
import { useApplyAllCountries } from "../../../Apply/_components/AcademicInfo/_api/AcademicInfo";
import {
  AdditionalInfoProps,
  AllMaritalResponse,
  AllProvinceResponse,
  AllReligionResponse,
} from "./_api/AdditionalInfoApi.types";
import {
  usePreRegistrationCity,
  usePreRegistrationMarital,
  usePreRegistrationProvince,
  usePreRegistrationReligion,
} from "./_api/AdditionalInfo";
import Div from "@/app/_components/core/Div/Div";
import { AllCountryResponse } from "../../../Apply/_components/AcademicInfo/_api/AcademicInfoApi.types";
import { selectDefaultValueGenerator } from "@/app/_components/core/antdComponents/CustomSelect/util/selectUtil";

const AdditionalInfo = ({data,countryResidenceLoading, next, outerStepPrev, form }: AdditionalInfoProps) => {
  const [isSelectMaritalOpen, setIsSelectMaritalOpen] = useState(false);
  const [isSelectCountriesOpen, setIsSelectCountriesOpen] = useState(false);
  const [isSelectReligionOpen, setIsSelectReligionOpen] = useState(false);
  const [selectedProvinceId, setSelectedProvinceId] = useState<number | null>(null);
  const [isProvinceSelected, setIsProvinceSelected] = useState<boolean>(false);
  const t = useTranslations();

  //? ================================  Api Calls ================================
  // get marital
  const {
    data: marital,
    isFetching: maritalLoading,
    isSuccess: isMaritalSuccess,
  } = usePreRegistrationMarital(isSelectMaritalOpen);

  // get countries
  const {
    data: countries,
    isFetching: countriesLoading,
    isSuccess: isCountriesSuccess,
  } = useApplyAllCountries(isSelectCountriesOpen);

  // get religions
  const {
    data: religions,
    isFetching: religionsLoading,
    isSuccess: isReligionsSuccess,
  } = usePreRegistrationReligion(isSelectReligionOpen);

  // get province
  const {
    data: province,
    isFetching: provinceLoading,
    isSuccess: isProvinceSuccess,
  } = usePreRegistrationProvince(data?.residenceRegionId ?? data?.nationalityId ?? null) ;

  // get city
  const {
    data: city,
    isFetching: cityLoading,
    isSuccess: isCitySuccess,
  } = usePreRegistrationCity(selectedProvinceId);

  //? ================================ Effects ================================
  useEffect(() => {
    if (data?.secondaryUpdate) {
      form?.setFieldsValue({
        religion: selectDefaultValueGenerator({
          id: data?.religionId,
          title: data?.religionTitle,
        }) as any,
        fatherName: data?.fatherName,
        fatherNationality: selectDefaultValueGenerator({
          id: data?.parentNationalityId,
          title: data?.parentNationalityTitle,
        }) as any,
      });
    }
  }, [countryResidenceLoading, data]);

  //* ================================ Util Functions ================================
  const handleProvinceChange = (value: number) => {
    setSelectedProvinceId(value);
    setIsProvinceSelected(Boolean(value));
    form.setFieldValue("residenceCity", undefined);
  };

  return (
    <Form layout="vertical" form={form}>
      <div className="flex flex-col grow gap-6 md:gap-8 2xl:gap-10 md:p-4 2xl:p-6 bg-bg-0 rounded-3xl">
        {/* title */}
        <div className="flex items-center gap-2">
          <IconInfo
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="var(--primary-500)"
            stroke="0"
          />
          <hr className="min-h-[54px] md:min-h-12 2xl:min-h-12 w-[1px] bg-text-300 " />
          <h5 className="text-text-50 text-lg md:text-xl 2xl:text-2xl">
            {t("additional_information")}
          </h5>
        </div>
        {/* Extra Information about yourself */}
        <div className="flex flex-col gap-3 2xl:gap-4">
          <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl">
            {t("extra_information_about_yourself")}
          </h5>
          <CustomAlert
            message={t("please_consider")}
            description={t("pre_registration_yourself_info_consider_alert_description")}
            showIcon
            type="warning"
            closeIcon
          />
          <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
            <CustomSelect
              name="maritalStatus"
              label={t("marital_status")}
              placeholder={t("select_your_marital_status")}
              rules={[REQUIRED_RULE]}
              isLoading={maritalLoading}
              options={marital?.map((item: AllMaritalResponse) => {
                return { title: item?.title, id: item?.id };
              })}
              onDropdownVisibleChange={(open) => setIsSelectMaritalOpen(open)}
              notFoundContent={!isMaritalSuccess ? <div>{t("loading")}</div> : undefined}
              form={form}
            />
            <CustomSelect
              name="religion"
              label={t("religion")}
              placeholder={t("select_your_Religion")}
              isLoading={religionsLoading}
              rules={[REQUIRED_RULE]}
              options={religions?.map((item: AllReligionResponse) => {
                return {
                  title: item?.title,
                  id: item?.id,
                };
              })}
              onDropdownVisibleChange={(open) => setIsSelectReligionOpen(open)}
              notFoundContent={
                !isReligionsSuccess ? <div>{t("loading")}</div> : undefined
              }
              form={form}
            />
            <CustomInput
              name="fatherName"
              label={t("father_name")}
              placeholder={t("enter_your_father_name")}
              rules={[REQUIRED_RULE]}
            />
            <CustomSelect
              name="fatherNationality"
              label={t("father_nationality")}
              form={form}
              placeholder={t("select_your_father_nationality")}
              isLoading={countriesLoading}
              rules={[REQUIRED_RULE]}
              options={countries?.map((item: AllCountryResponse) => {
                return { title: item?.title, value: item?.countryCode, id: item?.id };
              })}
              onDropdownVisibleChange={(open) => setIsSelectCountriesOpen(open)}
              notFoundContent={
                !isCountriesSuccess ? <div>{t("loading")}</div> : undefined
              }
            />
          </div>
        </div>
        {/* Your geographical location information */}
        <div className="flex flex-col gap-3 2xl:gap-4">
          <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl">
            {t("your_geographical_location_information")}
          </h5>
          <CustomAlert
            message={t("please_consider")}
            description={t("pre_registration_location_info_consider_alert_description")}
            showIcon
            type="warning"
            closeIcon
          />
          <div>
            <Div loading={countryResidenceLoading} className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
              <SingleVerticalItem
                title="country_of_residence"
                value={data?.residenceRegionTitle ?? data?.nationalityTitle}
              />
              <CustomSelect
                name="province"
                label={t("province_of_residence")}
                placeholder={t("select_your_province_of_residency")}
                rules={[REQUIRED_RULE]}
                isLoading={provinceLoading}
                options={province?.map((item: AllProvinceResponse) => {
                  return { title: item?.title, id: item?.id };
                })}
                notFoundContent={
                  !isProvinceSuccess ? <div>{t("loading")}</div> : undefined
                }
                onChange={(value) => handleProvinceChange(value as number)}
                disabled={!data}
                form={form}
              />
              <CustomSelect
                name="residenceCity"
                label={t("city_of_residence")}
                placeholder={t("select_your_city_of_residency")}
                rules={[REQUIRED_RULE]}
                isLoading={cityLoading}
                options={city?.map((item: AllProvinceResponse) => {
                  return { title: item?.title, id: item?.id };
                })}
                notFoundContent={!isCitySuccess ? <div>{t("loading")}</div> : undefined}
                disabled={!isProvinceSelected}
                form={form}
              />
            </Div>
            <CustomInput
              name="postalCode"
              label={t("postal_code")}
              rules={[REQUIRED_RULE]}
              placeholder={t("enter_your_postal_code")}
            />
            <CustomTextArea
              name="residentialAddress"
              label={t("residential_address")}
              rules={[REQUIRED_RULE]}
              placeholder={t("enter_your_complete_residential_address")}
            />
          </div>
        </div>
        {/* buttons */}
        <div className="flex justify-between">
          <CustomButton
            icon={<LeftOrRightArrowIcon position="left" />}
            onClick={outerStepPrev}
            iconPosition="start"
          >
            {t("back")}
          </CustomButton>
          <CustomButton
            icon={<LeftOrRightArrowIcon position="right" />}
            iconPosition="end"
            onClick={() => form.validateFields().then(next).catch(() => undefined)}
          >
            {t("next_step")}
          </CustomButton>
        </div>
      </div>
    </Form>
  );
};

export default AdditionalInfo;
