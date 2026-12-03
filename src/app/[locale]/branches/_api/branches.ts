import { getStudyOptions, mockCampus, mockLabel } from "@/lib/mock/studyCatalog";
import { MOCK_FLAG_IMAGES, MOCK_BRANCH_IMAGES, MOCK_LOGO } from "@/lib/mock/mockAssets";
import { getRequest, postRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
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

const getMockBranches = (): BranchesListModel[] => mockCampus.map((campus) => {
  const local = BRANCHES_LIST_MODEL_LIST_MOCK.find(({branchCode}) => branchCode === campus.id);
  const region = INTERNATIONALE_MODEL_LIST_MOCK.find(({id}) => id === campus.region)!;
  return {
    ...local, branchCode: campus.id, title: mockLabel(campus.title), latitude: campus.lat,
    longitude: campus.lon, regionCountryTitle: mockLabel([region.description, region.title]),
    regionCountryLogo: MOCK_FLAG_IMAGES[campus.flag], regionCountryId: campus.region,
    regionProvinceTitle: mockLabel(campus.city), regionProvinceId: campus.province,
    regionCityTitle: mockLabel(campus.city), regionCityId: campus.province * 10,
    mainImage: MOCK_BRANCH_IMAGES[campus.image], secondImage: MOCK_BRANCH_IMAGES[2], logo: MOCK_LOGO,
    description: mockLabel(["Sample campus for exploring the branches directory.", "پردیس نمونه برای آزمایش فهرست شعب."]),
    address: mockLabel(campus.city), phoneNumber: "", email: "", zipCode: "", students: 300, score: 4.2,
  };
});

// international
const getInternationaleList = (): Promise<InternationaleModel[]> => {
  if (isMockEnabled()) {
    return resolveMock(INTERNATIONALE_MODEL_LIST_MOCK.map((item) => ({...item, title: mockLabel([item.description, item.title])})));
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
    return resolveMock(getMockBranches().slice(pageNumber * pageSize, (pageNumber + 1) * pageSize));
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
    const eligible = new Set(getStudyOptions("branch", {
      group: model.groupIds, degree: model.degreeIds, country: model.countryIds,
    }).map(({id}) => id));
    const list = getMockBranches().filter(({branchCode}) => eligible.has(branchCode));
    const pageNumber = model.pageNo;
    const pageSize = model.pageSize;
    const content = list.slice(pageNumber * pageSize, (pageNumber + 1) * pageSize);
    const totalPages = Math.ceil(list.length / pageSize);
    return resolveMock({content: [content], pageNumber, pageSize, first: pageNumber === 0,
      last: pageNumber + 1 >= totalPages, totalElements: list.length, totalPages, size: content.length});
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
