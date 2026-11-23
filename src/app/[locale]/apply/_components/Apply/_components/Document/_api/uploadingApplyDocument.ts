import {
  getRequest,
  postRequestWithUpload,
  updateRequest,
} from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation, useQuery } from "@tanstack/react-query";

type UseUploadFileOption = {
  onSuccess?: (response: number) => void;
  onError?: (error: NetworkError) => void;
};

type uploadFileRequest = {
  formData: FormData;
  typeFileId: string;
};

const uploadFile = (model: uploadFileRequest): Promise<number> =>
  postRequestWithUpload<uploadFileRequest["formData"], number>(
    `/fstudent-backend/api/v1/file/uploadFile?typeFileId=${model?.typeFileId}`,
    // `/fstudent-backend/api/v1/file/uploadFile?typeFileId=${model?.typeFileId}`,
    model?.formData
  );

export const useUploadFile = ({ onSuccess, onError }: UseUploadFileOption) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: uploadFileRequest) => uploadFile(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

// ADD files to request
type FilesRequests = {
  files: number[];
  requestId: number;
};
const addFilesToRequest = (model: FilesRequests): Promise<number> => {
  return updateRequest<FilesRequests, number>(
    "/fstudent-backend/api/v1/request/addFilesToRequest",
    model
  );
};

export const useAddFilesToRequest = ({ onSuccess, onError }: UseUploadFileOption) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: FilesRequests) => addFilesToRequest(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

// GET REQUEST FILES
type GetRequestFiles = {
  id: number;
  fileType: string;
  url: string;
}[];
const getRequestFiles = (id: string | null): Promise<GetRequestFiles> =>
  getRequest<GetRequestFiles>(`fstudent-backend/api/v1/request/files?requestId=${id}`);

export const useGetRequestFiles = (id: string | null) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["getRequestFiles", id],
    queryFn: () => getRequestFiles(id),
    enabled: !!id,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// GET REQUIRED FILES
type REQUERYFILES = {
  fileTypeId: number;
  fileTypeTitle: string;
  isRequired: boolean;
  shouldShow: boolean;
};
type GetRequiredFiles = {
  sop: REQUERYFILES | null;
  cv: REQUERYFILES | null;
  passportPhoto: REQUERYFILES | null;
  passport: REQUERYFILES | null;
  transcript: REQUERYFILES | null;
  degree: REQUERYFILES | null;
  residenceCertificate: REQUERYFILES | null;
  preUniversityCertificate: REQUERYFILES | null;
};
const getRequiredFiles = (id: string | null): Promise<GetRequiredFiles> =>
  getRequest<GetRequiredFiles>(`/fstudent-backend/api/v1/request/${id}/required-files`);

export const useGetRequiredFiles = (id: string | null) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["getRequiredFiles", id],
    queryFn: () => getRequiredFiles(id),
    enabled: !!id,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};
