import { getMockCourseDetail, mockLabel } from "@/lib/mock/studyCatalog";
import { saveMockAcademic } from "@/lib/mock/admissionsDemo";
import { getRequest, postRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ALL_COUNTRY_RESPONSE_LIST_MOCK,
  ALL_DEGREE_RESPONSE_LIST_MOCK,
  ALL_FIELD_RESPONSE_LIST_MOCK,
  ALL_NATIONALITIES_RESPONSE_LIST_MOCK,
  FIELDS_BY_DEGREE_MOCK,
  DEMO_ACADEMIC_FIELDS_EN,
  DEMO_CITIZENSHIPS_EN,
  FIELDS_OF_STUDY_BY_ID_MOCK,
} from "../helper/mock/AcademicInfoApiMockData";
import {
  AllCountryResponse,
  AllDegreeResponse,
  AllFieldResponse,
  AllNationalitiesResponse,
  ApplyFirstStepFirstPage,
  ApplyingForFollowingResponse,
  FieldsOfStudyById,
  UseApplyOptions,
} from "./AcademicInfoApi.types";

// GET DEGREE
const getAllDegreeFn = (): Promise<AllDegreeResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_DEGREE_RESPONSE_LIST_MOCK.map((item) => ({...item, title: mockLabel([item.description, item.title])})));
  }
  return getRequest<AllDegreeResponse[]>(
    "/fstudent-backend/api/v1/basicInformation/allDegrees",
    undefined,
    true
  );
};

export const useAllDegree = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allDegree"],
    queryFn: getAllDegreeFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// GET FIELD OF STUDY
const getAllFieldFn = (): Promise<AllFieldResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_FIELD_RESPONSE_LIST_MOCK);
  }
  return getRequest<AllFieldResponse[]>(
    "/fstudent-backend/api/v1/course/allFields",
    undefined,
    true
  );
};

export const useAllField = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allField"],
    queryFn: getAllFieldFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// GET ALL COUNTRIES
const getAllCountriesFn = (): Promise<AllCountryResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_COUNTRY_RESPONSE_LIST_MOCK.map((item) => ({...item, title: mockLabel([item.description, item.title])})));
  }
  return getRequest<AllCountryResponse[]>(
    "/fstudent-backend/api/v1/basicInformation/countries",
    undefined,
    true
  );
};

// GET ALL NATIONALITIES
const getAllNationalitiesFn = (): Promise<AllNationalitiesResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_NATIONALITIES_RESPONSE_LIST_MOCK.map((item, index) => ({...item, title: mockLabel([DEMO_CITIZENSHIPS_EN[index] ?? item.title, item.title])})));
  }
  return getRequest<AllNationalitiesResponse[]>(
    "/fstudent-backend/api/v1/basicInformation/citizen-ships",
    undefined,
    true
  );
};

export const useApplyAllCountries = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allCountries"],
    queryFn: getAllCountriesFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

export const useApplyAllNationalities = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allNationalities"],
    queryFn: getAllNationalitiesFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// SEND INFO
const applyFirstStepFirstPage = (model: ApplyFirstStepFirstPage): Promise<number> => {
  if (isMockEnabled()) {
    return saveMockAcademic(model).then((id) => resolveMock(id));
  }
  return postRequest<ApplyFirstStepFirstPage, number>(
    "/fstudent-backend/api/v1/request/insertRequest",
    model
  );
};

export const useApplySendInfoFirstStepFirstPage = ({
  onSuccess,
  onError,
}: UseApplyOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: ApplyFirstStepFirstPage) => applyFirstStepFirstPage(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

// GET APPLYING FOR FOLLOWING
const getApplyingForFollowing = (
  id: string | null
): Promise<ApplyingForFollowingResponse> => {
  if (isMockEnabled()) {
    return Promise.resolve().then(() => resolveMock(getMockCourseDetail(Number(id))));
  }
  return getRequest<ApplyingForFollowingResponse>(
    `fstudent-backend/api/v1/course/courseDetail/${id}`,
    undefined,
    true
  );
};

export const useApplyingForFollowingId = (id: string | null) => {
  const { data, isFetching, isSuccess, error, isError } = useQuery({
    queryKey: ["applyingCourseDetail", id],
    queryFn: () => getApplyingForFollowing(id),
    enabled: !!id,
  });
  return {
    data,
    isFetching,
    isSuccess,
    courseDetailError: error,
    isCourseDetailError: isError,
  };
};

// GET FIELD OF STUDY BY ID

const getFieldsById = (id: string | undefined): Promise<FieldsOfStudyById> => {
  if (isMockEnabled()) {
    const degreeId = id ? Number(id) : NaN;
    const fields = FIELDS_BY_DEGREE_MOCK[degreeId] ?? FIELDS_OF_STUDY_BY_ID_MOCK;
    return resolveMock(fields.map((item) => ({...item, title: mockLabel([DEMO_ACADEMIC_FIELDS_EN[item.id] ?? item.title, item.title])})));
  }
  return getRequest<FieldsOfStudyById>(
    `/fstudent-backend/api/v1/course/fieldByDegree/${id}`,
    undefined,
    true
  );
};

export const useGetFieldsById = (id: string | undefined) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["fieldsById", id],
    queryFn: () => getFieldsById(id),
    enabled: !!id,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};
