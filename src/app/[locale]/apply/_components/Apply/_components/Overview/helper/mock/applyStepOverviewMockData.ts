/** Mock preview payload for Apply overview step. */

import { MOCK_PLACEHOLDER_IMAGE } from "@/lib/mock/mockAssets";

export type GetPreviewResponseMock = {
  firstName: string;
  lastName: string;
  middleName: string;
  nickName: string;
  gender: string;
  birthDate: string;
  nationality: number;
  degreeCourseRequest: string;
  fieldCourseRequest: string;
  branchCourseRequest: string;
  semesterCourseRequest: string;
  degreeRequest: string;
  fieldRequest: string;
  countryRequest: string;
  gpaRequest: number;
  issuingInstitutionRequest: string;
  citizenshipRequest: string;
  countryOfResidenceRequest: string;
  passportNumberRequest: string;
  files: {
    passportPhoto: string;
    Passport: string;
    transcriptCertificate: string;
    degreeCertificate: string;
    cv: string;
    sop: string;
    preUniversityCertificate: string;
    residenceCertificate: string;
  };
  genderId: null;
  nationalityId: number;
  requestDate: string;
  identificationNumber: string;
  iranianGpa: string;
  haveInterview: true;
  degreeCourseRequestId: number;
  fieldCourseRequestId: number;
  branchCourseRequestId: number;
  semesterCourseRequestId: number;
  degreeRequestId: number;
  fieldRequestId: number;
  countryRequestId: number;
  citizenshipRequestId: number;
  countryOfResidenceRequestId: number;
};

export const GET_PREVIEW_RESPONSE_MOCK: GetPreviewResponseMock = {
  firstName: "علی",
  lastName: "محمدی",
  middleName: "",
  nickName: "علی",
  gender: "مرد",
  birthDate: "2000-05-15",
  nationality: 1,
  degreeCourseRequest: "کارشناسی",
  fieldCourseRequest: "مهندسی کامپیوتر",
  branchCourseRequest: "شعبه تهران",
  semesterCourseRequest: "پاییز ۱۴۰۵",
  degreeRequest: "دیپلم",
  fieldRequest: "ریاضی فیزیک",
  countryRequest: "ایران",
  gpaRequest: 17.5,
  issuingInstitutionRequest: "دبیرستان نمونه",
  citizenshipRequest: "ایرانی",
  countryOfResidenceRequest: "ایران",
  passportNumberRequest: "K12345678",
  files: {
    passportPhoto: MOCK_PLACEHOLDER_IMAGE,
    Passport: MOCK_PLACEHOLDER_IMAGE,
    transcriptCertificate: MOCK_PLACEHOLDER_IMAGE,
    degreeCertificate: MOCK_PLACEHOLDER_IMAGE,
    cv: MOCK_PLACEHOLDER_IMAGE,
    sop: MOCK_PLACEHOLDER_IMAGE,
    preUniversityCertificate: MOCK_PLACEHOLDER_IMAGE,
    residenceCertificate: MOCK_PLACEHOLDER_IMAGE,
  },
  genderId: null,
  nationalityId: 1,
  requestDate: "2026-04-01T10:00:00.000000",
  identificationNumber: "0012345678",
  iranianGpa: "17.50",
  haveInterview: true,
  degreeCourseRequestId: 2,
  fieldCourseRequestId: 101,
  branchCourseRequestId: 1,
  semesterCourseRequestId: 1,
  degreeRequestId: 1,
  fieldRequestId: 201,
  countryRequestId: 10,
  citizenshipRequestId: 1,
  countryOfResidenceRequestId: 10,
};
