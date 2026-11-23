"use client";
import { useState } from "react";
import CanApply from "./_components/CanApply/CanApply";
import Category from "./_components/Category/Category";
// import Suggested from "./_components/Suggested/Suggested";
import { setFilteredItemsType } from "./_types/fieldOfStudy.types";

export const dynamic = "force-dynamic";

const FieldOfStudy = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [filteredItems, setFilteredItems] = useState<setFilteredItemsType>({
    branchIds: [],
    degreeIds: [],
    fieldId: [],
    groupId: 0,
    provinceRegionIds: [],
    countries: [],
    semesters: [],
  });

  return (
    <main className="flex flex-col gap-6 md:gap-10 2xl:gap-20 py-6 md:py-8 2xl:py-10 px-4 md:px-8 2xl:px-[124px]">
      <Category
        setSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
        setFilteredItems={setFilteredItems}
        setCurrentPage={setCurrentPage}
      />
      <CanApply
        filteredItems={filteredItems}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
      {/* //todo[Atefeh]:uncomment when api got ready */}
      {/* <Suggested /> */}
    </main>
  );
};

export default FieldOfStudy;
