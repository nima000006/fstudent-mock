/** Mock option/list fixtures for Academic Info apply APIs. */

import { MOCK_BRANCH_IMAGES, MOCK_FLAG_IMAGES } from "@/lib/mock/mockAssets";
import type {
  AllDegreeResponse,
  AllFieldResponse,
  AllCountryResponse,
  AllNationalitiesResponse,
  ApplyingForFollowingResponse,
  FieldsOfStudyById,
} from "../../_api/AcademicInfoApi.types";

export const ALL_DEGREE_RESPONSE_LIST_MOCK: AllDegreeResponse[] = [
  { id: 1, title: "دیپلم", description: "High school diploma" },
  { id: 2, title: "کارشناسی", description: "Bachelor degree" },
  { id: 3, title: "کارشناسی ارشد", description: "Master degree" },
  { id: 4, title: "دکتری", description: "Doctoral degree" },
];

export const ALL_DEGREE_RESPONSE_MOCK: AllDegreeResponse = ALL_DEGREE_RESPONSE_LIST_MOCK[1];

export const ALL_FIELD_RESPONSE_LIST_MOCK: AllFieldResponse[] = [
  { id: 101, title: "مهندسی کامپیوتر", description: "Computer Engineering" },
  { id: 102, title: "مهندسی برق", description: "Electrical Engineering" },
  { id: 103, title: "مدیریت بازرگانی", description: "Business Administration" },
  { id: 104, title: "حقوق بین‌الملل", description: "International Law" },
  { id: 105, title: "پزشکی", description: "Medicine" },
];

export const ALL_FIELD_RESPONSE_MOCK: AllFieldResponse = ALL_FIELD_RESPONSE_LIST_MOCK[0];

/** Fields returned by `fieldByDegree/:id` — keyed by degree id. */
export const FIELDS_BY_DEGREE_MOCK: Record<number, FieldsOfStudyById> = {
  1: [
    { id: 201, title: "ریاضی فیزیک", description: null },
    { id: 202, title: "علوم انسانی", description: null },
  ],
  2: [
    { id: 101, title: "مهندسی کامپیوتر", description: null },
    { id: 102, title: "مهندسی برق", description: null },
    { id: 103, title: "مدیریت بازرگانی", description: null },
    { id: 106, title: "زبان انگلیسی", description: null },
  ],
  3: [
    { id: 301, title: "هوش مصنوعی", description: null },
    { id: 302, title: "MBA", description: null },
    { id: 303, title: "روابط بین‌الملل", description: null },
  ],
  4: [
    { id: 401, title: "علوم داده", description: null },
    { id: 402, title: "بیوتکنولوژی", description: null },
  ],
};

export const FIELDS_OF_STUDY_BY_ID_MOCK: FieldsOfStudyById = FIELDS_BY_DEGREE_MOCK[2];

export const ALL_COUNTRY_RESPONSE_LIST_MOCK: AllCountryResponse[] = [
  {
    id: 10,
    regionType: 1,
    logo: null,
    countryCode: "IR",
    title: "ایران",
    description: "Iran",
    latitude: null,
    longitude: null,
  },
  {
    id: 11,
    regionType: 1,
    logo: null,
    countryCode: "TR",
    title: "ترکیه",
    description: "Turkey",
    latitude: null,
    longitude: null,
  },
  {
    id: 12,
    regionType: 1,
    logo: null,
    countryCode: "AE",
    title: "امارات متحده عربی",
    description: "United Arab Emirates",
    latitude: null,
    longitude: null,
  },
  {
    id: 13,
    regionType: 1,
    logo: null,
    countryCode: "DE",
    title: "آلمان",
    description: "Germany",
    latitude: null,
    longitude: null,
  },
  {
    id: 14,
    regionType: 1,
    logo: null,
    countryCode: "IQ",
    title: "عراق",
    description: "Iraq",
    latitude: null,
    longitude: null,
  },
];

export const ALL_COUNTRY_RESPONSE_MOCK: AllCountryResponse = ALL_COUNTRY_RESPONSE_LIST_MOCK[0];

export const ALL_NATIONALITIES_RESPONSE_LIST_MOCK: AllNationalitiesResponse[] = [
  { id: 1, title: "ایرانی" },
  { id: 2, title: "افغانستانی" },
  { id: 3, title: "عراقی" },
  { id: 4, title: "ترک" },
  { id: 5, title: "سایر" },
];

export const ALL_NATIONALITIES_RESPONSE_MOCK: AllNationalitiesResponse =
  ALL_NATIONALITIES_RESPONSE_LIST_MOCK[0];

export const APPLYING_FOR_FOLLOWING_RESPONSE_MOCK: ApplyingForFollowingResponse = {
  applicationEndDisplayDate: "2026-09-30T23:59:59.000000",
  applicationEndPreRegistrationDate: "2026-08-15T23:59:59.000000",
  applicationEndRegistrationDate: "2026-09-30T23:59:59.000000",
  applicationFee: 50,
  applicationStartDisplayDate: "2026-03-01T00:00:00.000000",
  applicationStartPreRegistrationDate: "2026-03-01T00:00:00.000000",
  applicationStartRegistrationDate: "2026-06-01T00:00:00.000000",
  branchCityLat: 35.6892,
  branchCityLong: 51.389,
  branchCityRegionTitle: "تهران",
  branchCountryLogo: MOCK_FLAG_IMAGES.IR,
  branchCountryRegionTitle: "ایران",
  branchMainImage: MOCK_BRANCH_IMAGES[0],
  branchProvinceRegionTitle: "تهران",
  branchTitle: "شعبه تهران",
  degreeTitle: "کارشناسی",
  duration: 8,
  fieldDescription: "برنامه مهندسی نرم‌افزار با تمرکز بر توسعه وب و موبایل",
  fieldsTitle: "مهندسی کامپیوتر",
  groupTitle: "فنی و مهندسی",
  id: 1001,
  languageProficiency: "B2",
  minDegreeRequired: "دیپلم",
  minGPA: "14",
  preRegistrationFee: 20,
  registrationFee: 100,
  semesterTitle: "پاییز ۱۴۰۵",
  translationFee: 35,
  tuitionFee: 4500,
};

export const APPLY_INSERT_REQUEST_ID_MOCK = 9001;

export const DEMO_ACADEMIC_FIELDS_EN: Record<number, string> = {101: "Computer Engineering", 102: "Electrical Engineering", 103: "Business Administration", 106: "English Language", 201: "Mathematics and Physics", 202: "Humanities", 301: "Artificial Intelligence", 302: "Business Administration", 303: "International Relations", 401: "Data Science", 402: "Biotechnology"};
export const DEMO_CITIZENSHIPS_EN = ["Iranian", "Afghan", "Iraqi", "Turkish", "Other"];
