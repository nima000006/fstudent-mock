import { getMockRequests } from "@/lib/mock/admissionsDemo";
import { isMockEnabled } from "@/lib/mock/mockRequest";
import { getSession } from "next-auth/react";
import { getRequest } from "@/core/http-service/http-service";
import { useQuery } from "@tanstack/react-query";
import {
  GetAllRequestCountResponse,
  GetAllRequestResponse,
  UserInfoResponse,
} from "./profileApi.type";

// GET All REQUEST
const getAllRequestFn = (menuId: number | null): Promise<GetAllRequestResponse[]> =>
  isMockEnabled() ? getMockRequests().then((rows) => rows.filter(({requestStatus}) =>
    !menuId || (menuId === 1 && [0, 3, 4, 5].includes(requestStatus)) || (menuId === 2 && requestStatus === 6)
    || (menuId === 3 && requestStatus === 1) || (menuId === 4 && requestStatus === 2)
  )) : getRequest<GetAllRequestResponse[]>(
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
  isMockEnabled() ? getMockRequests().then((rows) => ({
    totalCount: rows.length, pendingCount: rows.filter(({requestStatus}) => [0, 3, 4, 5].includes(requestStatus)).length,
    confirmedCount: rows.filter(({requestStatus}) => requestStatus === 6).length,
    rejectedCount: rows.filter(({requestStatus}) => requestStatus === 1).length,
    returnedCount: rows.filter(({requestStatus}) => requestStatus === 2).length,
  })) : getRequest<GetAllRequestCountResponse>(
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
  isMockEnabled() ? getSession().then((session) => {
    const name = (session?.user as { name?: string } | undefined)?.name;
    const [first, ...rest] = (name || "Demo Applicant").trim().split(/\s+/);
    return {
      id: 1, registerDate: "", phoneNumberRegionCode: "", phoneNumberRegionId: 10,
      phoneNumber: "", email: session?.user?.email || "", birthDate: "", nationalityRegionId: 10,
      firstname: first, lastname: rest.join(" "), middleName: "", genderId: 0, uuid: session?.user?.sub ?? "",
    };
  }) : getRequest<UserInfoResponse>(`/auth/api/v1/international-student/user/info`);

export const useUserInfo = () => {
  return useQuery({
    queryKey: ["userInfo"],
    queryFn: getUserInfoFn,
  });
};
