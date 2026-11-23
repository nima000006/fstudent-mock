type InitialSelectedItems = {
  degreeIds: number[];
  groupIds: number[];
  countryIds: number[];
};

export const branchesFilterItemsReducer = (
  state: InitialSelectedItems,
  action: { type: string; payload: number[] }
) => {
  switch (action.type) {
    case "degree":
      return {
        ...state,
        degreeIds: action.payload,
      };
    case "country":
      return {
        ...state,
        countryIds: action.payload,
      };
    case "group":
      return {
        ...state,
        groupIds: action.payload,
      };
    case "reset":
      return {
        degreeIds: [],
        groupIds: [],
        countryIds: [],
      };
    default:
      return state;
  }
};
