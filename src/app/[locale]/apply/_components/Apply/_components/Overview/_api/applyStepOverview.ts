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
    return resolveMock(GET_PREVIEW_RESPONSE_MOCK as GetPreviewResponse);
  }
  return getRequest<GetPreviewResponse>(`fstudent-backend/api/v1/request/preview/${model.id}`);
};

export const useGetPreview = (model: GetPreview) => {
  const { data, isFetching, isSuccess, isError, error } = useQuery({
    queryKey: ["apply"],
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
    return resolveMock(1);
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
