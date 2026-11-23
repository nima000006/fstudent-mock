"use client";
import React, { useEffect, useReducer, useState } from "react";
import { useTranslations } from "next-intl";
import { Checkbox, Form, Modal, Pagination } from "antd";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { BranchCard } from "@/app/_components/core/branchCard";
import { IconCross, IconFilter } from "@/app/_components/core/icons/icons";
import { useAllDegree } from "../apply/_components/Apply/_components/AcademicInfo/_api/AcademicInfo";
import Div from "@/app/_components/core/Div/Div";
import { useBranchesListAdvanceFilter, useInternationaleList } from "./_api/branches";
import { fieldsOfStudiesGroupList } from "../study-finder/_components/Category/_utils/categoryUtils";
import { branchesFilterItemsReducer } from "./_utils/branchesUtils";
import CustomEmpty from "@/app/_components/core/antdComponents/CustomEmpty/CustomEmpty";
import {
  BranchesListAdvanceFilterResult,
  BranchesListModel,
} from "./_api/branches.types";
import { PaginationIcon } from "@/app/_components/core/paginationIcon";
import "./_branches.css";

const pageSize = 9; // Items per page

const initialSelectedItems = {
  countryIds: [],
  degreeIds: [],
  groupIds: [],
};

const Branches = () => {
  const [branchesData, setBranchesData] = useState<BranchesListModel[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedItems, selectedItemsDispatch] = useReducer(
    branchesFilterItemsReducer,
    initialSelectedItems
  );

  const [openModal, setOpenModal] = useState(false);

  const [form] = Form.useForm();

  const t = useTranslations();

  //? ================================  Api Calls ================================
  const { data: degreesList, isFetching: isDegreesListLoading } = useAllDegree(true);

  const { data: internationalList, isFetching: isInternationalListLoading } =
    useInternationaleList();

  const {
    mutate: getBranchListAdvanceFilter,
    isPending: isBranchListAdvanceFilterLoading,
  } = useBranchesListAdvanceFilter({ onSuccess: branchListAdvanceFilterOnSuccess });

  //? ================================ Effects ================================
  useEffect(() => {
    const abortController = new AbortController();
    // const requestTimestamp = Date.now(); // Generate a unique timestamp for this request
    // requestTimestampRef.current = requestTimestamp; // Save the latest timestamp
    getBranchListAdvanceFilter({
      countryIds: selectedItems?.countryIds,
      degreeIds: selectedItems?.degreeIds,
      groupIds: selectedItems?.groupIds,
      pageNo: currentPage - 1,
      pageSize,
      signal: abortController.signal,
    });

    return () => {
      abortController.abort();
    };
  }, [
    selectedItems?.countryIds,
    selectedItems?.groupIds,
    selectedItems?.degreeIds,
    currentPage,
    pageSize,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedItems?.countryIds, selectedItems?.groupIds, selectedItems?.degreeIds]);

  //* ================================ Util Functions ================================
  function branchListAdvanceFilterOnSuccess(response: BranchesListAdvanceFilterResult) {
    setBranchesData(response?.content?.[0]);
    setTotalItems(response?.totalElements);
  }

  // modal handler
  const showModal = () => {
    setOpenModal(true);
    form.setFieldsValue({
      countryIds: selectedItems?.countryIds,
      degreeIds: selectedItems?.degreeIds,
      groupIds: selectedItems?.groupIds,
    });
  };

  const handleCancel = () => {
    setOpenModal(false);
  };

  const resetFilterHandler = () => {
    selectedItemsDispatch({ type: "reset", payload: [] });
    form.setFieldsValue({
      countryIds: [],
      degreeIds: [],
      groupIds: [],
    });
    handleCancel();
  };

  const applyFilterHandler = () => {
    const { countryIds, groupIds, degreeIds } = form.getFieldsValue();

    selectedItemsDispatch({ type: "country", payload: countryIds });
    selectedItemsDispatch({
      type: "group",
      payload: groupIds,
    });
    selectedItemsDispatch({ type: "degree", payload: degreeIds });

    setCurrentPage(1);
    setOpenModal(false);
  };

  const paginationClickHandler = (page: number) => {
    setCurrentPage(page);
  };

  const countryChangeHandler = (checkedValues: number[]) => {
    selectedItemsDispatch({ type: "country", payload: checkedValues });
  };

  const studyFieldChangeHandler = (checkedValues: number[]) => {
    selectedItemsDispatch({
      type: "group",
      payload: checkedValues,
    });
  };

  const degreeChangeHandler = (checkedValues: number[]) => {
    selectedItemsDispatch({ type: "degree", payload: checkedValues });
  };

  return (
    <>
      {/* modal */}
      <Modal
        open={openModal}
        rootClassName="branches-container"
        title={
          <header className="w-full p-4 flex justify-between">
            <span>{t("filter_results")}</span>
            <IconCross
              width={24}
              height={24}
              fill="var(--text-50)"
              stroke="0"
              viewBox="0 0 24 24"
            />
          </header>
        }
        onCancel={handleCancel}
        width={700}
        footer={null}
      >
        <Form form={form}>
          <div className="flex flex-col gap-6 lg:flex-row lg:space-x-6 lg:flex-wrap">
            <Form.Item name="countryIds">
              <Checkbox.Group>
                <div className="flex flex-col space-y-4">
                  <h3 className="text-neutral-950 dark:text-neutral-50 font-semibold">
                    {t("by_country")}
                  </h3>
                  <Div loading={isInternationalListLoading} className="flex flex-col">
                    {internationalList?.map((item) => (
                      <Checkbox key={item?.id} value={item?.id}>
                        {item?.title}
                      </Checkbox>
                    ))}
                  </Div>
                </div>
              </Checkbox.Group>
            </Form.Item>
            <Form.Item name="groupIds">
              <Checkbox.Group className="flex flex-col space-y-4">
                <h3 className="text-neutral-950 dark:text-neutral-50 font-semibold">
                  {t("by_field_of_studies_groups")}
                </h3>
                <div className="flex flex-col">
                  {fieldsOfStudiesGroupList?.map((item) => (
                    <Checkbox key={item?.id} value={item?.id}>
                      {t(item?.title)}
                    </Checkbox>
                  ))}
                </div>
              </Checkbox.Group>
            </Form.Item>
            <Form.Item name="degreeIds">
              <Checkbox.Group className="flex flex-col space-y-4">
                <h3 className="text-neutral-950 dark:text-neutral-50 font-semibold">
                  {t("academic_level")}
                </h3>
                <Div loading={isDegreesListLoading} className="flex flex-col">
                  {degreesList?.map((degree) => (
                    <Checkbox key={degree.id} value={degree.id}>
                      {degree?.title}
                    </Checkbox>
                  ))}
                </Div>
              </Checkbox.Group>
            </Form.Item>
          </div>
          <footer className="flex gap-2 py-6 sticky bottom-0 z-10 shadow-sm bg-neutral-50 dark:bg-bg-2 ">
            <CustomButton
              key="back"
              onClick={resetFilterHandler}
              className="w-5/12 md:w-3/12"
            >
              {t("reset_filters")}
            </CustomButton>
            <CustomButton
              key="link"
              target="_blank"
              type="primary"
              htmlType="submit"
              onClick={applyFilterHandler}
              className="w-8/12 md:w-10/12"
            >
              {t("apply_filters")}
            </CustomButton>
          </footer>
        </Form>
      </Modal>

      {/* content */}
      <div className="flex flex-col gap-6 md:gap-10 2xl:gap-20  py-6 md:py-8 2xl:py-10 px-4 md:px-8 2xl:px-[124px]">
        <section>
          <div className="flex flex-col gap-3 2xl:gap-4">
            <h1 className="text-center  dark:text-neutral-50 xs:text-2xl  md:text-3xl 2xl:text-4xl">
              {t("all_branches_of_azad_university")}
            </h1>
            <h3 className="text-center text-neutral-700 dark:text-neutral-300 text-base ls:text-lg lg:text-xl">
              {t("branches_sub_title")}
            </h3>
          </div>
          <div className="2xl:hidden">
            <CustomButton
              className="w-full mt-9 border-gray-500 text-neutral-950"
              size="large"
              icon={
                <IconFilter
                  width={17}
                  height={16}
                  fill="var(--text-50)"
                  stroke="0"
                  viewBox="0 0 17 16"
                />
              }
              iconPosition="end"
              onClick={showModal}
            >
              {t("filter_results")}
            </CustomButton>
          </div>
        </section>
        <section className="grid 2xl:grid-cols-5 2xl:gap-6">
          <aside className="hidden 2xl:flex 2xl:flex-col 2xl:gap-6 col-span-1 bg-bg-1 p-6 rounded-[10px]">
            <h2 className="text-2xl">{t("filters")}</h2>
            <div className="flex flex-col gap-6">
              <Checkbox.Group
                onChange={countryChangeHandler}
                className="flex flex-col gap-4"
                value={selectedItems?.countryIds}
              >
                <h3 className="text-neutral-950 dark:text-neutral-50 font-semibold">
                  {t("by_country")}
                </h3>
                <Div loading={isInternationalListLoading} className="flex flex-col">
                  {internationalList?.map((item) => (
                    <Checkbox key={item?.id} value={item?.id}>
                      {item?.title}
                    </Checkbox>
                  ))}
                </Div>
              </Checkbox.Group>
              <Checkbox.Group
                onChange={studyFieldChangeHandler}
                className="flex flex-col gap-4"
                value={selectedItems?.groupIds}
              >
                <h3 className="text-neutral-950 dark:text-neutral-50 font-semibold">
                  {t("by_field_of_studies_groups")}
                </h3>
                <div className="flex flex-col">
                  {fieldsOfStudiesGroupList?.map((item) => (
                    <Checkbox key={item?.id} value={item?.id}>
                      {t(item?.title)}
                    </Checkbox>
                  ))}
                </div>
              </Checkbox.Group>
              <Checkbox.Group
                onChange={degreeChangeHandler}
                className="flex flex-col gap-4"
                value={selectedItems?.degreeIds}
              >
                <h3 className="text-neutral-950 dark:text-neutral-50 font-semibold">
                  {t("academic_level")}
                </h3>
                <Div loading={isDegreesListLoading} className="flex flex-col">
                  {degreesList?.map((degree) => (
                    <Checkbox key={degree.id} value={degree.id}>
                      {degree?.title}
                    </Checkbox>
                  ))}
                </Div>
              </Checkbox.Group>
            </div>
          </aside>
          <Div
            loading={isBranchListAdvanceFilterLoading}
            className="col-span-5 2xl:col-span-4 flex flex-col gap-4 md:gap-5 2xl:gap-6"
          >
            {branchesData?.length !== 0 ? (
              <div className="flex flex-col h-full justify-between gap-4 md:gap-5 2xl:gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3">
                  {branchesData?.map((branch) => {
                    return <BranchCard data={branch} key={branch?.branchCode} />;
                  })}
                </div>
                <Pagination
                  align="center"
                  total={totalItems}
                  current={currentPage}
                  pageSize={pageSize}
                  showSizeChanger={false}
                  onChange={(page) => paginationClickHandler(page)}
                  nextIcon={<PaginationIcon position="right" />}
                  prevIcon={<PaginationIcon position="left" />}
                />
              </div>
            ) : (
              <div className="mt-48">
                <CustomEmpty />
              </div>
            )}
          </Div>
        </section>
      </div>
    </>
  );
};

export default Branches;
