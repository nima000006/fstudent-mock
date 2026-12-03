import { NetworkError } from "@/types/network-error.interface";

type IdTitle = {
  id: number;
  title: string;
};
// degree
export type DegreesModel = IdTitle;

// fields of study
export type FieldsOfStudyModel = {
  degreeIds: number[];
  groupId: number;
};

export type FieldsOfStudyResult = IdTitle;

export type UseFieldsOfStudyOptions = {
  onSuccess?: (response: FieldsOfStudyResult[]) => void;
  onError?: (error: NetworkError) => void;
};

// branches

export type BranchStudyGroupWithDegreesModel = {
  degrees: number[];
  fields: number[];
  studyGroupId: number;
};
export type BranchStudyGroupWithDegreesResult = IdTitle;

export type UseBranchStudyGroupWithDegreesOptions = {
  onSuccess?: (response: BranchStudyGroupWithDegreesResult[]) => void;
  onError?: (error: NetworkError) => void;
};

// semester
export type SemesterByGroupIdBranchDegreeFieldModel = {
  branchIds: number[];
  degreeIds: number[];
  fieldIds: number[];
  studyGroupId: number;
};

export type SemesterByGroupIdBranchDegreeFieldResult = IdTitle;

export type SemesterByGroupIdBranchDegreeFieldOptions = {
  onSuccess?: (response: SemesterByGroupIdBranchDegreeFieldResult[]) => void;
  onError?: (error: NetworkError) => void;
};

// country
export type CountriesBranchGroupWithDegreesAndFieldsModel = {
  branches: number[];
  degrees: number[];
  fields: number[];
  semesters: number[];
  studyGroupId: number;
};

export type CountriesBranchGroupWithDegreesAndFieldsResult = IdTitle;

export type CountriesBranchGroupWithDegreesAndFieldsOptions = {
  onSuccess?: (response: CountriesBranchGroupWithDegreesAndFieldsResult[]) => void;
  onError?: (error: NetworkError) => void;
};

// province
export type ProvinceBranchGroupWithDegreesAndFieldsModel = {
  branches: number[];
  degrees: number[];
  fields: number[];
  regions: number[];
  semesters: number[];
  studyGroupId: number;
};

export type ProvinceBranchGroupWithDegreesAndFieldsResult = IdTitle;

export type ProvinceBranchGroupWithDegreesAndFieldsOptions = {
  onSuccess?: (response: ProvinceBranchGroupWithDegreesAndFieldsResult[]) => void;
  onError?: (error: NetworkError) => void;
};

// study finder list
export type AllCoursesByCourseAdvanceFilterRequestModel = {
  branchIds: number[];
  degreeIds: number[];
  fieldId: number[];
  groupId: number;
  pageNumber: number;
  pageSize: number;
  countries?: number[];
  provinceRegionIds: number[];
  semesters: number[];
};

export type CoursesByCourseAdvanceFilterType = {
  courseId: number;
  branchMainImage: string;
  branchTitle: string;
  filedTitle: string;
  degreeTitle: string;
  applicationStartDate: string;
  applicationEndDate: string;
  duration: number;
  tuitionFee: number;
  applicationFee: number;
  currency: string;
  countryRegionTitle: string;
  provinceRegionTitle: string;
  provinceLatitude: number;
  provinceLongitude: number;
  countryLogo: string;
  semesterTitle: string;
};

export type AllCoursesByCourseAdvanceFilterRequestResult = {
  content: [CoursesByCourseAdvanceFilterType[]];
  first: boolean;
  last: boolean;
  pageNumber: number;
  pageSize: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

export type AllCoursesByCourseAdvanceFilterRequestOptions = {
  onSuccess?: (response: AllCoursesByCourseAdvanceFilterRequestResult) => void;
  onError?: (error: NetworkError) => void;
};

// course detail
export type CourseDetailResult = {
  applicationEndDisplayDate: string;
  applicationEndPreRegistrationDate: string;
  applicationEndRegistrationDate: string;
  applicationFee: number;
  applicationStartDisplayDate: string;
  applicationStartPreRegistrationDate: string;
  applicationStartRegistrationDate: string;
  branchCityLat: number;
  branchCityLong: number;
  branchCityRegionTitle: string;
  branchCountryLogo: string;
  branchCountryRegionTitle: string;
  branchMainImage: string;
  branchProvinceRegionTitle: string;
  branchTitle: string;
  degreeTitle: string;
  duration: number;
  fieldDescription: string;
  fieldsTitle: string;
  groupTitle: string;
  id: number;
  languageProficiency: string;
  minDegreeRequired: string;
  minGPA: string;
  preRegistrationFee: number;
  registrationFee: number;
  semesterTitle: string;
  translationFee: number;
  tuitionFee: number;
};
