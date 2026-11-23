import {
  IconArt,
  IconBasicScience,
  IconEngineeringTwo,
  IconHumanities,
  IconIt,
  IconMedical,
} from "@/app/_components/core/icons/icons";

export const fieldsOfStudiesGroupList = [
  {
    id: 1,
    title: "medical_sciences",
    icon: IconMedical,
    iconWidth: "32",
  },
  {
    id: 2,
    title: "engineering",
    icon: IconEngineeringTwo,
    iconWidth: "32",
  },
  {
    id: 3,
    title: "information_technology",
    icon: IconIt,
    iconWidth: "32",
  },
  {
    id: 4,
    title: "art",
    icon: IconArt,
    iconWidth: "32",
  },
  {
    id: 5,
    title: "humanities",
    icon: IconHumanities,
    iconWidth: "32",
  },
  {
    id: 6,
    title: "basic_science",
    icon: IconBasicScience,
    iconWidth: "32",
  },
];

type InitialSelectedItems = {
  degree: number[];
  fieldOfStudy: number[];
  branch: number[];
  semester: number[];
  country: number[];
  province: number[];
};

export const initialSelectedItems = {
  degree: [],
  fieldOfStudy: [],
  branch: [],
  semester: [],
  country: [],
  province: [],
};

export const selectedItemsReducer = (
  state: InitialSelectedItems,
  action: { type: string; value: number[] }
) => {
  switch (action.type) {
    case "category":
      return {
        degree: [],
        fieldOfStudy: [],
        branch: [],
        semester: [],
        country: [],
        province: [],
      };
    case "degree":
      return {
        degree: action.value,
        fieldOfStudy: [],
        branch: [],
        semester: [],
        country: [],
        province: [],
      };
    case "fieldOfStudy":
      return {
        ...state,
        fieldOfStudy: action.value,
        branch: [],
        semester: [],
        country: [],
        province: [],
      };
    case "branch":
      return {
        ...state,
        branch: action.value,
        semester: [],
        country: [],
        province: [],
      };
    case "semester":
      return {
        ...state,
        semester: action.value,
        country: [],
        province: [],
      };
    case "country":
      return {
        ...state,
        country: action.value,
        province: [],
      };
    case "province":
      return {
        ...state,
        province: action.value,
      };
    default:
      return state;
  }
};
