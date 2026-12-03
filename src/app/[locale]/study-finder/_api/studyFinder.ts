import { getRequest, postRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { useMutation, useQuery } from "@tanstack/react-query";
import {getStudyOptions, getMockCourses, getMockCourseDetail} from "@/lib/mock/studyCatalog";
import {
  AllCoursesByCourseAdvanceFilterRequestModel,
  AllCoursesByCourseAdvanceFilterRequestOptions,
  AllCoursesByCourseAdvanceFilterRequestResult,
  BranchStudyGroupWithDegreesModel,
  BranchStudyGroupWithDegreesResult,
  CountriesBranchGroupWithDegreesAndFieldsModel,
  CountriesBranchGroupWithDegreesAndFieldsOptions,
  CountriesBranchGroupWithDegreesAndFieldsResult,
  CourseDetailResult,
  DegreesModel,
  FieldsOfStudyModel,
  FieldsOfStudyResult,
  ProvinceBranchGroupWithDegreesAndFieldsModel,
  ProvinceBranchGroupWithDegreesAndFieldsOptions,
  ProvinceBranchGroupWithDegreesAndFieldsResult,
  SemesterByGroupIdBranchDegreeFieldModel,
  SemesterByGroupIdBranchDegreeFieldOptions,
  SemesterByGroupIdBranchDegreeFieldResult,
  UseBranchStudyGroupWithDegreesOptions,
  UseFieldsOfStudyOptions,
} from "./studyFinder.types";

// get Degrees list
const getDegreesByGroupId = (groupId: number | null): Promise<DegreesModel[]> => {
  if (isMockEnabled()) {
    return resolveMock(getStudyOptions("degree", { group: groupId ? [groupId] : undefined }));
  }
  return getRequest<DegreesModel[]>(
    `fstudent-backend/api/v1/course/degreesByGroupId?studyGroupIdList=${groupId}`,
    undefined,
    true
  );
};

export const useDegreesByGroupId = (groupId: number | null) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["degreesByGroupId", groupId],
    queryFn: () => getDegreesByGroupId(groupId),
    enabled: !!groupId,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// get field of study list
const getFieldsOfStudy = (model: FieldsOfStudyModel): Promise<FieldsOfStudyResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(getStudyOptions("field", {group: [model.groupId], degree: model.degreeIds}));
  }
  return postRequest<FieldsOfStudyModel, FieldsOfStudyResult[]>(
    "fstudent-backend/api/v1/course/getAllFieldsWithDegreesAndGroupId",
    model,
    undefined,
    true
  );
};

export const useFieldsOfStudy = ({ onSuccess, onError }: UseFieldsOfStudyOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: FieldsOfStudyModel) => getFieldsOfStudy(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// get branches
const getBranchStudyGroupWithDegrees = (
  model: BranchStudyGroupWithDegreesModel
): Promise<BranchStudyGroupWithDegreesResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(getStudyOptions("branch", {group: [model.studyGroupId], degree: model.degrees, field: model.fields}));
  }
  return postRequest<BranchStudyGroupWithDegreesModel, BranchStudyGroupWithDegreesResult[]>(
    "fstudent-backend/api/v1/branch/branchStudyGroupWithDegrees&fields",
    model,
    undefined,
    true
  );
};

export const useBranchStudyGroupWithDegrees = ({
  onSuccess,
  onError,
}: UseBranchStudyGroupWithDegreesOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: BranchStudyGroupWithDegreesModel) =>
      getBranchStudyGroupWithDegrees(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// semester
const getSemesterByGroupIdBranchDegreeField = (
  model: SemesterByGroupIdBranchDegreeFieldModel
): Promise<SemesterByGroupIdBranchDegreeFieldResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(getStudyOptions("semester", {group: [model.studyGroupId], degree: model.degreeIds, field: model.fieldIds, branch: model.branchIds}));
  }
  return postRequest<
    SemesterByGroupIdBranchDegreeFieldModel,
    SemesterByGroupIdBranchDegreeFieldResult[]
  >(
    "fstudent-backend/api/v1/course/allSemestersByGroupIdBranchDegreeField",
    model,
    undefined,
    true
  );
};

export const useSemesterByGroupIdBranchDegreeField = ({
  onSuccess,
  onError,
}: SemesterByGroupIdBranchDegreeFieldOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: SemesterByGroupIdBranchDegreeFieldModel) =>
      getSemesterByGroupIdBranchDegreeField(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// country
const getCountriesBranchGroupWithDegreesAndFields = (
  model: CountriesBranchGroupWithDegreesAndFieldsModel
): Promise<CountriesBranchGroupWithDegreesAndFieldsResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(getStudyOptions("country", {group: [model.studyGroupId], degree: model.degrees, field: model.fields, branch: model.branches, semester: model.semesters}));
  }
  return postRequest<
    CountriesBranchGroupWithDegreesAndFieldsModel,
    CountriesBranchGroupWithDegreesAndFieldsResult[]
  >(
    "fstudent-backend/api/v1/basicInformation/countriesBranchStudyGroupWithDegrees&fields&branch&semester",
    model,
    undefined,
    true
  );
};

export const useCountriesBranchGroupWithDegreesAndFields = ({
  onSuccess,
  onError,
}: CountriesBranchGroupWithDegreesAndFieldsOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: CountriesBranchGroupWithDegreesAndFieldsModel) =>
      getCountriesBranchGroupWithDegreesAndFields(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// province
const getProvinceBranchGroupWithDegreesAndFields = (
  model: ProvinceBranchGroupWithDegreesAndFieldsModel
): Promise<ProvinceBranchGroupWithDegreesAndFieldsResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(getStudyOptions("province", {group: [model.studyGroupId], degree: model.degrees, field: model.fields, branch: model.branches, semester: model.semesters, country: model.regions}));
  }
  return postRequest<
    ProvinceBranchGroupWithDegreesAndFieldsModel,
    ProvinceBranchGroupWithDegreesAndFieldsResult[]
  >(
    "fstudent-backend/api/v1/basicInformation/provincesBranchStudyGroupWithDegrees&fields&branch&semester&country",
    model,
    undefined,
    true
  );
};

export const useProvinceBranchGroupWithDegreesAndFields = ({
  onSuccess,
  onError,
}: ProvinceBranchGroupWithDegreesAndFieldsOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: ProvinceBranchGroupWithDegreesAndFieldsModel) =>
      getProvinceBranchGroupWithDegreesAndFields(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// study finder list
const getAllCoursesByCourseAdvanceFilterRequest = (
  model: AllCoursesByCourseAdvanceFilterRequestModel
): Promise<AllCoursesByCourseAdvanceFilterRequestResult> => {
  if (isMockEnabled()) {
    return resolveMock(getMockCourses(model));
  }
  return postRequest<
    AllCoursesByCourseAdvanceFilterRequestModel,
    AllCoursesByCourseAdvanceFilterRequestResult
  >("fstudent-backend/api/v1/course/allCoursesByAdvanceFilter", model, undefined, true);
};

export const useAllCoursesByCourseAdvanceFilterRequest = ({
  onSuccess,
  onError,
}: AllCoursesByCourseAdvanceFilterRequestOptions) => {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (model: AllCoursesByCourseAdvanceFilterRequestModel) =>
      getAllCoursesByCourseAdvanceFilterRequest(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    data,
  };
};

// get course detail
const getCourseDetail = (courseId: string): Promise<CourseDetailResult> => {
  if (isMockEnabled()) {
    return Promise.resolve().then(() => resolveMock(getMockCourseDetail(Number(courseId))));
  }
  return getRequest<CourseDetailResult>(
    `fstudent-backend/api/v1/course/courseDetail/${courseId}`,
    undefined,
    true
  );
};

export const useCourseDetail = (courseId: string) => {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["courseDetail"],
    queryFn: () => getCourseDetail(courseId),
  });
  return {
    data,
    isFetching,
    isError,
  };
};
