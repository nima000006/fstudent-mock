export type GetAllRequestResponse = {
  activeLink: boolean;
  branch: string;
  dateOfApplication: string;
  degree: string;
  fieldOfStudy: string;
  isExpired: boolean;
  reasonDto: [
    {
      description: string;
      id: number;
      title: string;
    },
  ];
  requestCreatedDate: string;
  requestId: number;
  courseId: number;
  requestStatus: number;
  semester: string;
  studyGroup: string;
  timer: number;
  username: string;
  interviewUrl: string;
  interviewStartDate: string;
};

export type GetAllRequestCountResponse = {
  confirmedCount: number;
  pendingCount: number;
  rejectedCount: number;
  returnedCount: number;
  totalCount: number;
};

export type UserInfoResponse = {
  id: number;
  registerDate: string;
  phoneNumberRegionCode: string;
  phoneNumberRegionId: number;
  phoneNumber: string;
  email: string;
  birthDate: string;
  nationalityRegionId: number;
  firstname: string;
  lastname: string;
  middleName: string;
  genderId: number;
  uuid: string;
};
