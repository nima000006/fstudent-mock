import { getRequest } from "@/core/http-service/http-service";
import { useQuery } from "@tanstack/react-query";
import {
  GetAllRequestCountResponse,
  GetAllRequestResponse,
  UserInfoResponse,
} from "./profileApi.type";

// GET All REQUEST
const getAllRequestFn = (menuId: number | null): Promise<GetAllRequestResponse[]> =>
  getRequest<GetAllRequestResponse[]>(
    `/fstudent-backend/api/v1/request/getAllRequest?reasonTypeId=${menuId}`
  );

export const useAllRequestProfile = (menuId: number | null) => {
  const { data, isFetching } = useQuery({
    queryKey: ["allRequest", menuId],
    queryFn: () => getAllRequestFn(menuId),
  });
  return {
    data,
    isFetching,
  };
};

// GET ALL REQUEST COUNT
const getAllRequestCountFn = (): Promise<GetAllRequestCountResponse> =>
  getRequest<GetAllRequestCountResponse>(
    `/fstudent-backend/api/v1/request/getAllRequestCounts`
  );

export const useAllRequestCountProfile = () => {
  const { data, isFetching } = useQuery({
    queryKey: ["allRequestCount"],
    queryFn: () => getAllRequestCountFn(),
  });
  return {
    data,
    isFetching,
  };
};

const getUserInfoFn = (): Promise<UserInfoResponse> =>
  getRequest<UserInfoResponse>(`/auth/api/v1/international-student/user/info`);

export const useUserInfo = () => {
  return useQuery({
    queryKey: ["userInfo"],
    queryFn: getUserInfoFn,
  });
};
