import { NetworkError } from "@/types/http-errors.interface";

export type AllDegreeResponse = {
  id: number;
  title: string;
  description: string;
};

export type AllFieldResponse = {
  id: number;
  title: string;
  description: string;
};

export type AllCountryResponse = {
  id: number;
  regionType: number;
  logo: null;
  countryCode: string;
  title: string;
  description: string;
  latitude: null;
  longitude: null;
};
export type AllNationalitiesResponse = {
  id: number;
  title: string
};

export type UseApplyOptions = {
  onSuccess?: (response: number) => void;
  onError?: (error: NetworkError) => void;
};

export type ApplyFirstStepFirstPage = {
  citizenship: number;
  countryReceivingDegree: number;
  courseId: number;
  gpa: number;
  id: string;
  identificationNumber: string;
  issuingInstitution: string;
  lastDegree: number;
  lastField: number;
  officialIranGPA: number;
  passportNo: string;
  residenceRegion: number;
};

export type ApplyingForFollowingResponse = {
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
type SelectType = {
  label: string;
  title: string;
  value: string;
  key: number;
  item: {
    title: string;
    value: string;
    id: number;
  };
  code: number;
};
export type FormType = {
  degree: SelectType;
  field: SelectType;
  country: SelectType;
  gpa: string;
  issuingInstitution: string;
  citizenship: SelectType;
  countryResidence: SelectType;
  passportNumber: string;
  diplomaGpa: string;
  identificationNumber: string;
};

export type FieldsOfStudy = {
  id: number;
  title: string;
  description: null;
};

export type FieldsOfStudyById = FieldsOfStudy[];
