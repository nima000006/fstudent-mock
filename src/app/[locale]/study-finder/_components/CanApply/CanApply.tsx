import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Pagination } from "antd";
import { useTranslations } from "next-intl";
import StudyFinderCard from "../_shared/_components/StudyFinderCard/StudyFinderCard";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconFilter } from "@/app/_components/core/icons/icons";
import CanApplyFilterModal from "./helper/modals/Filter/CanApplyFilterModal";
import { useAllCoursesByCourseAdvanceFilterRequest } from "../../_api/studyFinder";
import { setFilteredItemsType } from "../../_types/fieldOfStudy.types";
import Div from "@/app/_components/core/Div/Div";
import CustomEmpty from "@/app/_components/core/antdComponents/CustomEmpty/CustomEmpty";
import {
  AllCoursesByCourseAdvanceFilterRequestResult,
  CoursesByCourseAdvanceFilterType,
} from "../../_api/studyFinder.types";
import "./_canApply.css";
import { PaginationIcon } from "@/app/_components/core/paginationIcon";

// const pageSize = 4; // Items per page

const CanApply = ({
  filteredItems: { degreeIds, groupId, fieldId, branchIds, provinceRegionIds, semesters, countries },
  setCurrentPage,
  currentPage,
}: {
  filteredItems: setFilteredItemsType;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  currentPage: number;
}) => {
  const [coursesData, setCoursesData] = useState<CoursesByCourseAdvanceFilterType[]>([]);

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [pageSize, setPageSize] = useState(4);

  const t = useTranslations();

  //? ================================  Api Calls ================================
  const {
    mutate: getAllCoursesByCourseAdvanceFilter,
    isPending: isAllCoursesByCourseAdvanceFilterLoading,
    data: allCoursesByCourseAdvanceFilterData,
  } = useAllCoursesByCourseAdvanceFilterRequest({ onSuccess });

  useEffect(() => {
    if (groupId && degreeIds?.length !== 0) {
      getAllCoursesByCourseAdvanceFilter({
        degreeIds: degreeIds,
        fieldId: fieldId,
        groupId: groupId,
        branchIds: branchIds,
        countries,
        provinceRegionIds: provinceRegionIds,
        semesters: semesters,
        pageNumber: currentPage - 1,
        pageSize: pageSize,
      });
    }
  }, [
    degreeIds,
    fieldId,
    groupId,
    branchIds,
    countries,
    provinceRegionIds,
    semesters,
    currentPage,
    pageSize,
  ]);

  //* ================================ Util Functions ================================
  const openFilterModalHandler = () => setIsFilterModalOpen(true);
  const closeFilterModalHandler = () => setIsFilterModalOpen(false);

  function onSuccess(response: AllCoursesByCourseAdvanceFilterRequestResult) {
    setCoursesData(response?.content?.[0]);
  }

  const paginationClickHandler = (page: number, pageSize: number) => {
    setCurrentPage(page);
    setPageSize(pageSize);
  };

  return (
    <>
      {isFilterModalOpen && (
        <CanApplyFilterModal open={isFilterModalOpen} onClose={closeFilterModalHandler} />
      )}

      <Div
        loading={isAllCoursesByCourseAdvanceFilterLoading}
        className="flex flex-col gap-3 2xl:gap-4"
      >
        {coursesData?.length !== 0 ? (
          <>
            {/* title */}
            <div className="flex flex-col gap-3 items-start md:flex-row justify-between md:items-center">
              <h3 className="text-lg md:text-xl 2xl:text-2xl text-text-50 font-bold">
                {t("you_can_apply_for_following")} (
                {allCoursesByCourseAdvanceFilterData?.totalElements
                  ? allCoursesByCourseAdvanceFilterData?.totalElements
                  : "0"}
                )
              </h3>
              <CustomButton
                icon={
                  <IconFilter
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    // todo[Atefeh]: uncomment when api got ready
                    // fill="var(--text-50)"
                    fill="var(--neutral-500)"
                    stroke="0"
                  />
                }
                iconPosition="end"
                disabled
                onClick={openFilterModalHandler}
              >
                {t("filter_results")}
              </CustomButton>
            </div>

            {/* list */}
            <div className="flex flex-col gap-4 md:gap-5 2xl:gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4 md:gap-5 2xl:gap-6">
                {coursesData?.map((item) => (
                  <StudyFinderCard key={item?.courseId} data={item} from="studyFinder" />
                ))}
              </div>
              <Pagination
                align="center"
                total={allCoursesByCourseAdvanceFilterData?.totalElements}
                current={currentPage}
                pageSize={pageSize}
                onChange={(page, pageSize) => paginationClickHandler(page, pageSize)}
                nextIcon={<PaginationIcon position="right" />}
                prevIcon={<PaginationIcon position="left" />}
              />
            </div>
          </>
        ) : (
          <CustomEmpty />
        )}
      </Div>
    </>
  );
};

export default CanApply;
