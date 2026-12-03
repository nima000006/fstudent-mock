"use client";

import React, { Dispatch, SetStateAction, useEffect, useReducer } from "react";
import { Form } from "antd";
import { useTranslations } from "next-intl";
import { IconSearchIcon } from "@/app/_components/core/icons/icons";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import {
  useBranchStudyGroupWithDegrees,
  useCountriesBranchGroupWithDegreesAndFields,
  useDegreesByGroupId,
  useFieldsOfStudy,
  useProvinceBranchGroupWithDegreesAndFields,
  useSemesterByGroupIdBranchDegreeField,
} from "../../../../_api/studyFinder";
import { setFilteredItemsType } from "../../../../_types/fieldOfStudy.types";
import {
  initialSelectedItems,
  selectedItemsReducer,
} from "../../_utils/categoryUtils";

type CategoryFiltersProps = {
  selectedCategory: number;
  setFilteredItems: Dispatch<SetStateAction<setFilteredItemsType>>;
  setCurrentPage: Dispatch<SetStateAction<number>>;
};

const CategoryFilters = ({
  selectedCategory,
  setFilteredItems,
  setCurrentPage,
}: CategoryFiltersProps) => {
  const t = useTranslations();
  const [searchForm] = Form.useForm();
  const [selectedItems, selectedItemsDispatch] = useReducer(
    selectedItemsReducer,
    initialSelectedItems
  );

  const {
    data: degreesData,
    isFetching: isDegreesDataLoading,
    isSuccess: isDegreesDataSuccess,
  } = useDegreesByGroupId(selectedCategory);

  const {
    mutate: getFieldsOfStudy,
    isPending: isFieldsOfStudyLoading,
    data: fieldOfStudyData,
    isSuccess: isFieldOfStudySuccess,
  } = useFieldsOfStudy({});

  const {
    mutate: getBranchStudyGroupWithDegrees,
    isPending: isBranchStudyGroupWithDegreesLoading,
    data: branchStudyGroupWithDegreesData,
    isSuccess: isBranchStudyGroupWithDegreesSuccess,
  } = useBranchStudyGroupWithDegrees({});

  const {
    mutate: getSemesterByGroupIdBranchDegreeField,
    isPending: isSemesterByGroupIdBranchDegreeFieldLoading,
    data: semesterByGroupIdBranchDegreeFieldData,
    isSuccess: isSemesterByGroupIdBranchDegreeFieldSuccess,
  } = useSemesterByGroupIdBranchDegreeField({});

  const {
    mutate: getCountriesBranchGroupWithDegreesAndFields,
    isPending: isCountriesBranchGroupWithDegreesAndFieldsLoading,
    data: countriesBranchGroupWithDegreesAndFieldsData,
    isSuccess: isCountriesBranchGroupWithDegreesAndFieldsSuccess,
  } = useCountriesBranchGroupWithDegreesAndFields({});

  const {
    mutate: getProvinceBranchGroupWithDegreesAndFields,
    isPending: isProvinceBranchGroupWithDegreesAndFieldsLoading,
    data: provinceBranchGroupWithDegreesAndFieldsData,
    isSuccess: isProvinceBranchGroupWithDegreesAndFieldsSuccess,
  } = useProvinceBranchGroupWithDegreesAndFields({});

  useEffect(() => {
    selectedItemsDispatch({ type: "category", value: [] });
    searchForm.resetFields();
  }, [selectedCategory, searchForm]);

  const degreeChangeHandler = (e: number[]) => {
    if (!!e.length) {
      getFieldsOfStudy({
        degreeIds: e,
        groupId: +selectedCategory,
      });
    }
    selectedItemsDispatch({ type: "degree", value: e });
    searchForm.setFieldsValue({
      field: undefined,
      branch: undefined,
      semester: undefined,
      country: undefined,
      province: undefined,
    });
  };

  const fieldOfStudyChangeHandler = (e: number[]) => {
    if (!!e.length) {
      getBranchStudyGroupWithDegrees({
        degrees: selectedItems.degree,
        fields: e,
        studyGroupId: +selectedCategory,
      });
    }
    searchForm.setFieldsValue({
      branch: undefined,
      semester: undefined,
      country: undefined,
      province: undefined,
    });
    selectedItemsDispatch({ type: "fieldOfStudy", value: e });
  };

  const branchChangeHandler = (e: number[]) => {
    if (!!e.length) {
      getSemesterByGroupIdBranchDegreeField({
        degreeIds: selectedItems.degree,
        fieldIds: selectedItems.fieldOfStudy,
        branchIds: e,
        studyGroupId: +selectedCategory,
      });
    }
    searchForm.setFieldsValue({
      semester: undefined,
      country: undefined,
      province: undefined,
    });
    selectedItemsDispatch({ type: "branch", value: e });
  };

  const semesterChangeHandler = (e: number[]) => {
    if (!!e.length) {
      getCountriesBranchGroupWithDegreesAndFields({
        degrees: selectedItems.degree,
        fields: selectedItems.fieldOfStudy,
        branches: selectedItems.branch,
        studyGroupId: +selectedCategory,
        semesters: e,
      });
    }
    searchForm.setFieldsValue({
      country: undefined,
      province: undefined,
    });
    selectedItemsDispatch({ type: "semester", value: e });
  };

  const countryChangeHandler = (e: number[]) => {
    if (!!e.length) {
      getProvinceBranchGroupWithDegreesAndFields({
        degrees: selectedItems.degree,
        fields: selectedItems.fieldOfStudy,
        branches: selectedItems.branch,
        studyGroupId: +selectedCategory,
        semesters: selectedItems.semester,
        regions: e,
      });
    }
    searchForm.setFieldsValue({
      province: undefined,
    });
    selectedItemsDispatch({ type: "country", value: e });
  };

  const searchStudyFinderHandler = () => {
    setCurrentPage(1);
    setFilteredItems({
      groupId: +selectedCategory,
      degreeIds: selectedItems.degree,
      fieldId: selectedItems.fieldOfStudy,
      branchIds: selectedItems.branch,
      semesters: selectedItems.semester,
      countries: selectedItems.country,
      provinceRegionIds: selectedItems.province,
    });
  };

  return (
    <>
      <div className="flex flex-col gap-3 2xl:gap-4 mt-2">
        <h3 className="text-base md:text-lg 2xl:text-xl text-info-500 text-center font-bold">
          {t("category_select_box_title")}
        </h3>
        <Form
          form={searchForm}
          layout="vertical"
          className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 md:gap-x-4 2xl:gap-4"
        >
          <CustomSelect
            name="degree"
            maxTagCount="responsive"
            label={t("degree")}
            placeholder={t("select_your_preferred_degree")}
            options={
              degreesData
                ? degreesData?.map((degree) => ({
                    id: degree?.id,
                    title: degree?.title,
                  }))
                : []
            }
            mode="multiple"
            onChange={(e: unknown) => degreeChangeHandler(e as number[])}
            isLoading={isDegreesDataLoading}
            notFoundContent={!isDegreesDataSuccess ? <div>{t("loading")}</div> : undefined}
          />
          <CustomSelect
            name="field"
            disabled={selectedItems.degree.length === 0 || isFieldsOfStudyLoading}
            maxTagCount="responsive"
            label={t("field_of_study")}
            placeholder={t("select_your_preferred_field_of_study")}
            options={
              fieldOfStudyData
                ? fieldOfStudyData?.map((degree) => ({
                    id: degree?.id,
                    title: degree?.title,
                  }))
                : []
            }
            mode="multiple"
            onChange={(e: unknown) => fieldOfStudyChangeHandler(e as number[])}
            isLoading={isFieldsOfStudyLoading}
            notFoundContent={
              !isFieldOfStudySuccess ? <div>{t("loading")}</div> : undefined
            }
          />
          <CustomSelect
            name="branch"
            disabled={selectedItems.fieldOfStudy.length === 0 || isBranchStudyGroupWithDegreesLoading}
            maxTagCount="responsive"
            label={t("branch")}
            placeholder={t("select_your_preferred_branch")}
            options={
              branchStudyGroupWithDegreesData
                ? branchStudyGroupWithDegreesData?.map((degree) => ({
                    id: degree?.id,
                    title: degree?.title,
                  }))
                : []
            }
            mode="multiple"
            onChange={(e: unknown) => branchChangeHandler(e as number[])}
            isLoading={isBranchStudyGroupWithDegreesLoading}
            notFoundContent={
              !isBranchStudyGroupWithDegreesSuccess ? (
                <div>{t("loading")}</div>
              ) : undefined
            }
          />
          <CustomSelect
            name="semester"
            disabled={selectedItems.branch.length === 0 || isSemesterByGroupIdBranchDegreeFieldLoading}
            maxTagCount="responsive"
            label={t("semester")}
            placeholder={t("select_your_preferred_semester")}
            options={
              semesterByGroupIdBranchDegreeFieldData
                ? semesterByGroupIdBranchDegreeFieldData?.map((degree) => ({
                    id: degree?.id,
                    title: degree?.title,
                  }))
                : []
            }
            mode="multiple"
            onChange={(e: unknown) => semesterChangeHandler(e as number[])}
            isLoading={isSemesterByGroupIdBranchDegreeFieldLoading}
            notFoundContent={
              !isSemesterByGroupIdBranchDegreeFieldSuccess ? (
                <div>{t("loading")}</div>
              ) : undefined
            }
          />
          <CustomSelect
            name="country"
            disabled={selectedItems.semester.length === 0 || isCountriesBranchGroupWithDegreesAndFieldsLoading}
            maxTagCount="responsive"
            label={t("country")}
            placeholder={t("select_your_preferred_country")}
            options={
              countriesBranchGroupWithDegreesAndFieldsData
                ? countriesBranchGroupWithDegreesAndFieldsData?.map((degree) => ({
                    id: degree?.id,
                    title: degree?.title,
                  }))
                : []
            }
            className="2xl:col-start-2 2xl:col-end-3"
            mode="multiple"
            onChange={(e: unknown) => countryChangeHandler(e as number[])}
            isLoading={isCountriesBranchGroupWithDegreesAndFieldsLoading}
            notFoundContent={
              !isCountriesBranchGroupWithDegreesAndFieldsSuccess ? (
                <div>{t("loading")}</div>
              ) : undefined
            }
          />
          <CustomSelect
            name="province"
            disabled={selectedItems.country.length === 0 || isProvinceBranchGroupWithDegreesAndFieldsLoading}
            maxTagCount="responsive"
            label={t("province")}
            placeholder={t("select_your_preferred_city")}
            options={
              provinceBranchGroupWithDegreesAndFieldsData
                ? provinceBranchGroupWithDegreesAndFieldsData?.map((degree) => ({
                    id: degree?.id,
                    title: degree?.title,
                  }))
                : []
            }
            className="2xl:col-start-3 2xl:col-end-4"
            mode="multiple"
            onChange={(e: unknown) =>
              selectedItemsDispatch({ type: "province", value: e as number[] })
            }
            isLoading={isProvinceBranchGroupWithDegreesAndFieldsLoading}
            notFoundContent={
              !isProvinceBranchGroupWithDegreesAndFieldsSuccess ? (
                <div>{t("loading")}</div>
              ) : undefined
            }
          />
        </Form>
      </div>
      <CustomButton
        icon={
          <IconSearchIcon
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill={
              selectedItems.degree.length === 0
                ? "var(--text-disabled)"
                : "var(--neutral-50)"
            }
            stroke="0"
          />
        }
        iconPosition="end"
        {...(selectedItems.degree.length !== 0 && { type: "primary" })}
        disabled={selectedItems.degree.length === 0}
        className="w-full"
        onClick={searchStudyFinderHandler}
      >
        {t("search")}
      </CustomButton>
    </>
  );
};

export default CategoryFilters;
