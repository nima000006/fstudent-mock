/** Mock option/list fixtures for Study Finder cascade and course APIs. */

import {
  MOCK_BRANCH_IMAGES,
  MOCK_FLAG_IMAGES,
} from "@/lib/mock/mockAssets";
import type {
  DegreesModel,
  FieldsOfStudyModel,
  FieldsOfStudyResult,
  BranchStudyGroupWithDegreesModel,
  BranchStudyGroupWithDegreesResult,
  SemesterByGroupIdBranchDegreeFieldModel,
  SemesterByGroupIdBranchDegreeFieldResult,
  CountriesBranchGroupWithDegreesAndFieldsModel,
  CountriesBranchGroupWithDegreesAndFieldsResult,
  ProvinceBranchGroupWithDegreesAndFieldsModel,
  ProvinceBranchGroupWithDegreesAndFieldsResult,
  AllCoursesByCourseAdvanceFilterRequestModel,
  CoursesByCourseAdvanceFilterType,
  AllCoursesByCourseAdvanceFilterRequestResult,
  CourseDetailResult,
} from "../../_api/studyFinder.types";

export const DEGREES_MODEL_LIST_MOCK: DegreesModel[] = [
  { id: 1, title: "کاردانی" },
  { id: 2, title: "کارشناسی" },
  { id: 3, title: "کارشناسی ارشد" },
  { id: 4, title: "دکتری" },
];

export const DEGREES_MODEL_MOCK: DegreesModel = DEGREES_MODEL_LIST_MOCK[1];

export const FIELDS_OF_STUDY_MODEL_MOCK: FieldsOfStudyModel = {
  degreeIds: [2],
  groupId: 1,
};

export const FIELDS_OF_STUDY_RESULT_LIST_MOCK: FieldsOfStudyResult[] = [
  { id: 101, title: "مهندسی کامپیوتر" },
  { id: 102, title: "مهندسی برق" },
  { id: 103, title: "مهندسی عمران" },
  { id: 104, title: "معماری" },
  { id: 105, title: "مهندسی صنایع" },
];

export const FIELDS_OF_STUDY_RESULT_MOCK: FieldsOfStudyResult = FIELDS_OF_STUDY_RESULT_LIST_MOCK[0];

export const BRANCH_STUDY_GROUP_WITH_DEGREES_MODEL_MOCK: BranchStudyGroupWithDegreesModel = {
  degrees: [2],
  fields: [101],
  studyGroupId: 1,
};

export const BRANCH_STUDY_GROUP_WITH_DEGREES_RESULT_LIST_MOCK: BranchStudyGroupWithDegreesResult[] = [
  { id: 1, title: "شعبه تهران" },
  { id: 2, title: "شعبه اصفهان" },
  { id: 3, title: "شعبه شیراز" },
  { id: 4, title: "شعبه مشهد" },
];

export const BRANCH_STUDY_GROUP_WITH_DEGREES_RESULT_MOCK: BranchStudyGroupWithDegreesResult =
  BRANCH_STUDY_GROUP_WITH_DEGREES_RESULT_LIST_MOCK[0];

export const SEMESTER_BY_GROUP_ID_BRANCH_DEGREE_FIELD_MODEL_MOCK: SemesterByGroupIdBranchDegreeFieldModel =
  {
    branchIds: [1],
    degreeIds: [2],
    fieldIds: [101],
    studyGroupId: 1,
  };

export const SEMESTER_BY_GROUP_ID_BRANCH_DEGREE_FIELD_RESULT_LIST_MOCK: SemesterByGroupIdBranchDegreeFieldResult[] =
  [
    { id: 1, title: "پاییز ۱۴۰۵" },
    { id: 2, title: "بهار ۱۴۰۶" },
    { id: 3, title: "تابستان ۱۴۰۶" },
  ];

export const SEMESTER_BY_GROUP_ID_BRANCH_DEGREE_FIELD_RESULT_MOCK: SemesterByGroupIdBranchDegreeFieldResult =
  SEMESTER_BY_GROUP_ID_BRANCH_DEGREE_FIELD_RESULT_LIST_MOCK[0];

export const COUNTRIES_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_MODEL_MOCK: CountriesBranchGroupWithDegreesAndFieldsModel =
  {
    branches: [1],
    degrees: [2],
    fields: [101],
    semesters: [1],
    studyGroupId: 1,
  };

export const COUNTRIES_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_LIST_MOCK: CountriesBranchGroupWithDegreesAndFieldsResult[] =
  [
    { id: 10, title: "ایران" },
    { id: 11, title: "ترکیه" },
    { id: 12, title: "امارات متحده عربی" },
  ];

export const COUNTRIES_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_MOCK: CountriesBranchGroupWithDegreesAndFieldsResult =
  COUNTRIES_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_LIST_MOCK[0];

export const PROVINCE_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_MODEL_MOCK: ProvinceBranchGroupWithDegreesAndFieldsModel =
  {
    branches: [1],
    degrees: [2],
    fields: [101],
    regions: [10],
    semesters: [1],
    studyGroupId: 1,
  };

export const PROVINCE_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_LIST_MOCK: ProvinceBranchGroupWithDegreesAndFieldsResult[] =
  [
    { id: 101, title: "تهران" },
    { id: 102, title: "اصفهان" },
    { id: 103, title: "فارس" },
    { id: 104, title: "خراسان رضوی" },
  ];

export const PROVINCE_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_MOCK: ProvinceBranchGroupWithDegreesAndFieldsResult =
  PROVINCE_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_LIST_MOCK[0];

export const ALL_COURSES_BY_COURSE_ADVANCE_FILTER_REQUEST_MODEL_MOCK: AllCoursesByCourseAdvanceFilterRequestModel =
  {
    branchIds: [1],
    degreeIds: [2],
    fieldId: [101],
    groupId: 1,
    pageNumber: 0,
    pageSize: 10,
    provinceRegionIds: [101],
    semesters: [1],
  };

export const COURSES_BY_COURSE_ADVANCE_FILTER_TYPE_MOCK: CoursesByCourseAdvanceFilterType = {
  courseId: 1001,
  branchMainImage: MOCK_BRANCH_IMAGES[0],
  branchTitle: "شعبه تهران",
  filedTitle: "مهندسی کامپیوتر",
  degreeTitle: "کارشناسی",
  applicationStartDate: "2026-03-01T00:00:00.000000",
  applicationEndDate: "2026-09-30T23:59:59.000000",
  duration: 8,
  tuitionFee: 4500,
  applicationFee: 50,
  currency: "USD",
  countryRegionTitle: "ایران",
  provinceRegionTitle: "تهران",
  provinceLatitude: 35.6892,
  provinceLongitude: 51.389,
  countryLogo: MOCK_FLAG_IMAGES.IR,
  semesterTitle: "پاییز ۱۴۰۵",
};

export const ALL_COURSES_BY_COURSE_ADVANCE_FILTER_REQUEST_RESULT_MOCK: AllCoursesByCourseAdvanceFilterRequestResult =
  {
    content: [
      [
        COURSES_BY_COURSE_ADVANCE_FILTER_TYPE_MOCK,
        {
          ...COURSES_BY_COURSE_ADVANCE_FILTER_TYPE_MOCK,
          courseId: 1002,
          branchMainImage: MOCK_BRANCH_IMAGES[1],
          branchTitle: "شعبه اصفهان",
          filedTitle: "مهندسی برق",
          tuitionFee: 4200,
          provinceRegionTitle: "اصفهان",
          provinceLatitude: 32.6539,
          provinceLongitude: 51.666,
        },
        {
          ...COURSES_BY_COURSE_ADVANCE_FILTER_TYPE_MOCK,
          courseId: 1003,
          branchMainImage: MOCK_BRANCH_IMAGES[1],
          branchTitle: "شعبه شیراز",
          filedTitle: "معماری",
          degreeTitle: "کارشناسی ارشد",
          tuitionFee: 5200,
          provinceRegionTitle: "فارس",
          semesterTitle: "بهار ۱۴۰۶",
          countryLogo: MOCK_FLAG_IMAGES.TR,
        },
      ],
    ],
    first: true,
    last: true,
    pageNumber: 0,
    pageSize: 10,
    size: 3,
    totalElements: 3,
    totalPages: 1,
  };

export const COURSE_DETAIL_RESULT_MOCK: CourseDetailResult = {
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
