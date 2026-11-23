/** Auto-generated mock data from API/feature types. Adjust values as needed for local UI work. */

import type {
  GetAllRequestResponse,
  GetAllRequestCountResponse,
  UserInfoResponse,
} from "../../_api/profileApi.type";

export const GET_ALL_REQUEST_RESPONSE_MOCK: GetAllRequestResponse = {
  activeLink: true,
  branch: "branch-mock",
  dateOfApplication: "2026-05-02T10:20:27.741127",
  degree: "degree-mock",
  fieldOfStudy: "fieldOfStudy-mock",
  isExpired: true,
  reasonDto: [
    {
      description: "نمونه description",
      id: 1,
      title: "نمونه title",
    },
  ],
  requestCreatedDate: "2026-05-02T10:20:27.741127",
  requestId: 1,
  courseId: 1,
  requestStatus: 1,
  semester: "semester-mock",
  studyGroup: "studyGroup-mock",
  timer: 10,
  username: "نمونه username",
  interviewUrl: "https://example.com",
  interviewStartDate: "2026-05-02T10:20:27.741127",
};

export const GET_ALL_REQUEST_COUNT_RESPONSE_MOCK: GetAllRequestCountResponse = {
  confirmedCount: 10,
  pendingCount: 10,
  rejectedCount: 10,
  returnedCount: 10,
  totalCount: 10,
};

export const USER_INFO_RESPONSE_MOCK: UserInfoResponse = {
  id: 1,
  registerDate: "2026-05-02T10:20:27.741127",
  phoneNumberRegionCode: "09121234567",
  phoneNumberRegionId: 1,
  phoneNumber: "09121234567",
  email: "user@example.com",
  birthDate: "2026-05-02T10:20:27.741127",
  nationalityRegionId: 1,
  firstname: "نمونه firstname",
  lastname: "نمونه lastname",
  middleName: "نمونه middleName",
  genderId: 1,
  uuid: "30acd599-f0fd-4d67-9593-aab003100e2e",
};

export const USER_INFO_RESPONSE_LIST_MOCK: UserInfoResponse[] = [
{
  id: 1,
  registerDate: "2026-05-02T10:20:27.741127",
  phoneNumberRegionCode: "09121234567",
  phoneNumberRegionId: 1,
  phoneNumber: "09121234567",
  email: "user@example.com",
  birthDate: "2026-05-02T10:20:27.741127",
  nationalityRegionId: 1,
  firstname: "نمونه firstname",
  lastname: "نمونه lastname",
  middleName: "نمونه middleName",
  genderId: 1,
  uuid: "30acd599-f0fd-4d67-9593-aab003100e2e",
},
{
  id: 1,
  registerDate: "2026-05-02T10:20:27.741127",
  phoneNumberRegionCode: "09121234567",
  phoneNumberRegionId: 1,
  phoneNumber: "09121234567",
  email: "user@example.com",
  birthDate: "2026-05-02T10:20:27.741127",
  nationalityRegionId: 1,
  firstname: "نمونه firstname",
  lastname: "نمونه lastname",
  middleName: "نمونه middleName",
  genderId: 1,
  uuid: "30acd599-f0fd-4d67-9593-aab003100e2e",
},
];
