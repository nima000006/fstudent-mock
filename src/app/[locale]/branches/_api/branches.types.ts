import { NetworkError } from "@/types/network-error.interface";

// international list
export type InternationaleModel = {
  id: number;
  regionType: number;
  logo: string;
  countryCode: string;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
};

//  branch list without filter
export type BranchesListModel = {
  branchCode: number;
  latitude: number;
  longitude: number;
  mainImage: string;
  secondImage: string;
  phoneNumber: string;
  regionCountryTitle: string;
  regionCountryLogo: string;
  regionCountryId: number;
  regionProvinceTitle: string;
  regionProvinceId: number;
  regionCityTitle: string;
  regionCityId: number;
  logo: string;
  zipCode: string;
  students: number;
  email: string;
  score: number;
  title: string;
  description: string;
  address: string;
};

export type BranchesListRequest = {
  pageNumber: number;
  pageSize: number;
};

//  branch list with filter
export type BranchesListAdvanceFilterModel = {
  countryIds: number[];
  degreeIds: number[];
  groupIds: number[];
  pageNo: number;
  pageSize: number;
  signal: AbortSignal;
};

export type BranchesListAdvanceFilterResult = {
  content: [BranchesListModel[]];
  pageNumber: number;
  pageSize: number;
  first: boolean;
  last: boolean;
  totalElements: number;
  totalPages: number;
  size: number;
};

export type BranchesListAdvanceFilterOptions = {
  onSuccess?: (response: BranchesListAdvanceFilterResult) => void;
  onError?: (error: NetworkError) => void;
};
