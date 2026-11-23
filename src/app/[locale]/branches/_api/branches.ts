import { getRequest, postRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  BRANCHES_LIST_ADVANCE_FILTER_RESULT_MOCK,
  BRANCHES_LIST_MODEL_LIST_MOCK,
  INTERNATIONALE_MODEL_LIST_MOCK,
} from "../helper/mock/branchesMockData";
import {
  BranchesListAdvanceFilterModel,
  BranchesListAdvanceFilterOptions,
  BranchesListAdvanceFilterResult,
  BranchesListModel,
  BranchesListRequest,
  InternationaleModel,
} from "./branches.types";

// international
const getInternationaleList = (): Promise<InternationaleModel[]> => {
  if (isMockEnabled()) {
    return resolveMock(INTERNATIONALE_MODEL_LIST_MOCK);
  }
  return getRequest<InternationaleModel[]>(
    "fstudent-backend/api/v1/basicInformation/internationalBranchRegions",
    undefined,
    true
  );
};

export const useInternationaleList = () => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["internationalList"],
    queryFn: getInternationaleList,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// get branches list without filters
const getBranchesList = ({
  pageNumber,
  pageSize,
}: BranchesListRequest): Promise<BranchesListModel[]> => {
  if (isMockEnabled()) {
    return resolveMock(BRANCHES_LIST_MODEL_LIST_MOCK);
  }
  return getRequest<BranchesListModel[]>(
    `fstudent-backend/api/v1/branch/allBranchesWithDetail?pageNumber=${pageNumber}&pageSize=${pageSize}`,
    undefined,
    true
  );
};

export const useBranchesList = ({ pageNumber, pageSize }: BranchesListRequest) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["branchesList", pageNumber, pageSize],
    queryFn: () => getBranchesList({ pageNumber, pageSize }),
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// get branches list with filters
const getBranchesListAdvanceFilter = (
  model: BranchesListAdvanceFilterModel
): Promise<BranchesListAdvanceFilterResult> => {
  if (isMockEnabled()) {
    return resolveMock(BRANCHES_LIST_ADVANCE_FILTER_RESULT_MOCK);
  }
  return postRequest<BranchesListAdvanceFilterModel, BranchesListAdvanceFilterResult>(
    "fstudent-backend/api/v1/branch/getBranchesAdvanceFilter",
    model,
    undefined,
    true,
    false,
    model?.signal
  );
};

export const useBranchesListAdvanceFilter = ({
  onSuccess,
  onError,
}: BranchesListAdvanceFilterOptions) => {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (model: BranchesListAdvanceFilterModel) =>
      getBranchesListAdvanceFilter(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    data,
  };
};
