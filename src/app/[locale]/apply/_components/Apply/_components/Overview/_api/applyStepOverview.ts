import {
  ALL_COUNTRY_RESPONSE_LIST_MOCK, ALL_DEGREE_RESPONSE_LIST_MOCK, ALL_NATIONALITIES_RESPONSE_LIST_MOCK,
  DEMO_ACADEMIC_FIELDS_EN, DEMO_CITIZENSHIPS_EN, FIELDS_BY_DEGREE_MOCK,
} from "../../AcademicInfo/helper/mock/AcademicInfoApiMockData";
import { getMockDraft, getMockFiles, setMockStatus } from "@/lib/mock/admissionsDemo";
import { getMockCourseDetail, mockLabel } from "@/lib/mock/studyCatalog";
import { getRequest, postRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { useMutation, useQuery } from "@tanstack/react-query";
import { GET_PREVIEW_RESPONSE_MOCK } from "../helper/mock/applyStepOverviewMockData";

type GetPreview = {
  id: string;
};

type GetPreviewResponse = {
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

const getPreview = (model: GetPreview): Promise<GetPreviewResponse> => {
  if (isMockEnabled()) {
    return Promise.all([getMockDraft(Number(model.id)), getMockFiles(Number(model.id))]).then(([draft, list]) => {
      if (!draft) throw new Error("Demo application not found");
      const course = getMockCourseDetail(draft.course);
      const academic = draft.academic;
      const countryLabel = (id: number) => {
        const c = ALL_COUNTRY_RESPONSE_LIST_MOCK.find((item) => item.id === id);
        return c ? mockLabel([c.description, c.title]) : "";
      };
      const degree = ALL_DEGREE_RESPONSE_LIST_MOCK.find((item) => item.id === (academic?.lastDegree ?? 1));
      const field = FIELDS_BY_DEGREE_MOCK[academic?.lastDegree ?? 1]?.find((item) => item.id === (academic?.lastField ?? 201));
      const nationality = ALL_NATIONALITIES_RESPONSE_LIST_MOCK.find((item) => item.id === (academic?.citizenship ?? 1));
      const file = (type: string) => list.find((item) => item.fileType === type)?.url ?? "";
      return resolveMock({
        ...GET_PREVIEW_RESPONSE_MOCK,
        firstName: mockLabel(["Demo", "نمونه"]), lastName: mockLabel(["Applicant", "آزمایشی"]), nickName: "",
        passportNumberRequest: "", identificationNumber: "", issuingInstitutionRequest: "",
        countryRequest: countryLabel(academic?.countryReceivingDegree ?? 10),
        countryOfResidenceRequest: countryLabel(academic?.residenceRegion ?? 10),
        degreeRequest: degree ? mockLabel([degree.description, degree.title]) : "",
        fieldRequest: field ? mockLabel([DEMO_ACADEMIC_FIELDS_EN[field.id] ?? field.title, field.title]) : "",
        citizenshipRequest: nationality ? mockLabel([DEMO_CITIZENSHIPS_EN[nationality.id - 1] ?? nationality.title, nationality.title]) : "",
        degreeCourseRequest: course.degreeTitle, fieldCourseRequest: course.fieldsTitle,
        branchCourseRequest: course.branchTitle, semesterCourseRequest: course.semesterTitle,
        countryRequestId: academic?.countryReceivingDegree ?? 10, countryOfResidenceRequestId: academic?.residenceRegion ?? 10,
        degreeRequestId: academic?.lastDegree ?? 1, fieldRequestId: academic?.lastField ?? 201,
        citizenshipRequestId: academic?.citizenship ?? 1, gpaRequest: academic?.gpa ?? 17,
        files: {
          passportPhoto: file("passportPhoto"), Passport: file("Passport"),
          transcriptCertificate: file("transcriptCertificate"), degreeCertificate: file("degreeCertificate"),
          cv: file("resume"), sop: file("Statement.of.Purpose"),
          preUniversityCertificate: file("pre.university.certificate"), residenceCertificate: file("residenceCertificate"),
        },
      });
    });
  }
  return getRequest<GetPreviewResponse>(`fstudent-backend/api/v1/request/preview/${model.id}`);
};

export const useGetPreview = (model: GetPreview) => {
  const { data, isFetching, isSuccess, isError, error } = useQuery({
    queryKey: ["applicationPreview", model.id],
    queryFn: () => getPreview(model),
    enabled: !!model.id,
  });
  return {
    data,
    isFetching,
    isSuccess,
    isError,
    error,
  };
};

// Finalize Request
type FilesRequests = {
  id: string;
};
type UseUploadFileOption = {
  onSuccess?: (data: number) => void;
  onError?: (error: Error) => void;
};
const finalizeRequest = (model: FilesRequests): Promise<number> => {
  if (isMockEnabled()) {
    return setMockStatus(Number(model.id), 6);
  }
  return postRequest<void, number>(
    `/fstudent-backend/api/v1/request/finalizeUserRequest?requestId=${model?.id}`,
    undefined
  );
};

export const useFinalizeRequest = ({ onSuccess, onError }: UseUploadFileOption) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: FilesRequests) => finalizeRequest(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
