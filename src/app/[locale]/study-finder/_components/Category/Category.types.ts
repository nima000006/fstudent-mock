import { Dispatch, SetStateAction } from "react";
import { setFilteredItemsType } from "../../_types/fieldOfStudy.types";

export type CategoryProps = {
  setSelectedCategory: React.Dispatch<React.SetStateAction<number | null>>;
  selectedCategory: number | null;
  setFilteredItems: React.Dispatch<React.SetStateAction<setFilteredItemsType>>;
  setCurrentPage: Dispatch<SetStateAction<number>>;
};
