import { useTranslations } from "next-intl";
import React from "react";
import CategorySelectCard from "./_components/CategorySelectCard/CategorySelectCard";
import CategoryFilters from "./_components/CategoryFilters/CategoryFilters";
import { fieldsOfStudiesGroupList } from "./_utils/categoryUtils";
import { CategoryProps } from "./Category.types";

const Category = ({
  setSelectedCategory,
  selectedCategory,
  setFilteredItems,
  setCurrentPage,
}: CategoryProps) => {
  const t = useTranslations();

  return (
    <section className="flex flex-col gap-4 md:gap-6 2xl:gap-6 py-4 md:py-6 2xl:py-10 px-4 2xl:px-6 border rounded-3xl border-bg-2">
      <div className="flex flex-col gap-3 2xl:gap-4">
        <h3 className="text-base md:text-lg 2xl:text-xl text-info-500 text-center font-bold">
          {t("category_title")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 2xl:gap-5">
          {fieldsOfStudiesGroupList?.map((card) => (
            <CategorySelectCard
              key={card.id}
              Icon={card.icon}
              title={t(card.title)}
              onClick={() => setSelectedCategory(card.id)}
              isActive={card.id === selectedCategory}
              iconWidth={card.iconWidth}
            />
          ))}
        </div>
      </div>
      {selectedCategory ? (
        <CategoryFilters
          key={selectedCategory}
          selectedCategory={selectedCategory}
          setFilteredItems={setFilteredItems}
          setCurrentPage={setCurrentPage}
        />
      ) : null}
    </section>
  );
};

export default Category;
