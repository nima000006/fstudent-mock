import { getMockDraft } from "@/lib/mock/admissionsDemo";
import { mockLabel } from "@/lib/mock/studyCatalog";
import { getRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { useQuery } from "@tanstack/react-query";
import {
  ALL_MARITAL_RESPONSE_LIST_MOCK,
  ALL_PROVINCE_RESPONSE_LIST_MOCK,
  ALL_RELIGION_RESPONSE_LIST_MOCK,
  CITIES_BY_PROVINCE_MOCK,
  COUNTRY_RESIDENCE_MOCK,
} from "../helper/mock/AdditionalInfoApiMockData";
import {
  AllMaritalResponse,
  AllProvinceResponse,
  AllReligionResponse,
  CountryResidence,
} from "./AdditionalInfoApi.types";


const regions: Record<number, readonly [string, string]> = {
  10: ["Iran", "ایران"], 11: ["Türkiye", "ترکیه"], 12: ["United Arab Emirates", "امارات متحده عربی"],
  13: ["Germany", "آلمان"], 14: ["Iraq", "عراق"],
};
const iranProvinces: Record<number, string> = {101: "Tehran", 102: "Isfahan", 103: "Fars", 104: "Razavi Khorasan", 105: "East Azerbaijan"};
const iranCities: Record<number, string> = {1001: "Tehran", 1002: "Shahriar", 1003: "Rey", 1101: "Isfahan", 1102: "Kashan", 1201: "Shiraz", 1202: "Marvdasht", 1301: "Mashhad", 1401: "Tabriz"};
type MockRegion = readonly [number, string, string];
const foreignProvinces: Record<number, MockRegion[]> = {
  11: [[201, "Istanbul", "استانبول"], [202, "Ankara", "آنکارا"]],
  12: [[301, "Dubai", "دبی"], [302, "Abu Dhabi", "ابوظبی"]],
  13: [[401, "Berlin", "برلین"], [402, "Bavaria", "بایرن"]],
  14: [[501, "Baghdad", "بغداد"], [502, "Erbil", "اربیل"]],
};
const foreignCities: Record<number, MockRegion[]> = {
  201: [[2101, "Istanbul", "استانبول"], [2102, "Kadıköy", "کادیکوی"]],
  202: [[2201, "Ankara", "آنکارا"]],
  301: [[3101, "Dubai", "دبی"], [3102, "Hatta", "حتا"]],
  302: [[3201, "Abu Dhabi", "ابوظبی"], [3202, "Al Ain", "العین"]],
  401: [[4101, "Berlin", "برلین"]],
  402: [[4201, "Munich", "مونیخ"], [4202, "Nuremberg", "نورنبرگ"]],
  501: [[5101, "Baghdad", "بغداد"]],
  502: [[5201, "Erbil", "اربیل"]],
};
const makeRegion = ([id, en, fa]: MockRegion, regionType: number): AllProvinceResponse =>
  ({ id, regionType, title: mockLabel([en, fa]), logo: null, countryCode: null, description: null, latitude: null, longitude: null });

// GET RELIGION
const getAllReligionFn = (): Promise<AllReligionResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_RELIGION_RESPONSE_LIST_MOCK.map((item, index) => ({...item, title: mockLabel([["Islam", "Christianity", "Judaism", "Other", "Prefer not to say"][index] ?? item.title, item.title])})));
  }
  return getRequest<AllReligionResponse[]>(
    "/fstudent-backend/api/v1/basicInformation/religions",
    undefined,
    true
  );
};

export const usePreRegistrationReligion = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allReligion"],
    queryFn: getAllReligionFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// GET MARITAL
const getMaritalFn = (): Promise<AllMaritalResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_MARITAL_RESPONSE_LIST_MOCK.map((item, index) => ({...item, title: mockLabel([["Single", "Married", "Divorced", "Widowed"][index] ?? item.title, item.title])})));
  }
  return getRequest<AllMaritalResponse[]>(
    "/fstudent-backend/api/v1/basicInformation/marital-type",
    undefined,
    true
  );
};

export const usePreRegistrationMarital = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["maritalType"],
    queryFn: getMaritalFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// GET COUNTRY OF RESIDENCE
const getCountryResidenceFn = async (requestId?: string | null): Promise<CountryResidence> => {
  if (isMockEnabled()) {
    const draft = requestId ? await getMockDraft(Number(requestId)) : undefined;
    const residenceRegionId = draft?.academic?.residenceRegion ?? 10;
    return resolveMock({
      ...COUNTRY_RESIDENCE_MOCK, firstName: mockLabel(["Demo", "نمونه"]), lastName: mockLabel(["Applicant", "آزمایشی"]),
      residenceRegionId,
      residenceRegionTitle: mockLabel(regions[residenceRegionId] ?? regions[10]),
    });
  }
  return getRequest<CountryResidence>("/fstudent-backend/api/v1/fStudent/user");
};

export const usePreRegistrationCountryResidence = (requestId?: string | null) => {
  const { data, isFetching } = useQuery({
    queryKey: ["preRegisterCountryResidence", requestId],
    queryFn: () => getCountryResidenceFn(requestId),
  });
  return {
    data,
    isFetching,
  };
};

// province
const getAllProvinceFn = (id: number | null): Promise<AllProvinceResponse[]> => {
  if (isMockEnabled()) {
    if (id === 10 || id === 1) return resolveMock(ALL_PROVINCE_RESPONSE_LIST_MOCK.map((item) => ({
      ...item, title: mockLabel([iranProvinces[item.id] ?? item.title, item.title]),
    })));
    return resolveMock((foreignProvinces[id ?? 0] ?? []).map((province) => makeRegion(province, 2)));
  }
  return getRequest<AllProvinceResponse[]>(
    `/fstudent-backend/api/v1/basicInformation/provinces/${id}`
  );
};

export const usePreRegistrationProvince = (id: number | null) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allProvince", id],
    queryFn: () => getAllProvinceFn(id),
    enabled: !!id,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// city
const getAllCityFn = (id: number | null): Promise<AllProvinceResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(
      (CITIES_BY_PROVINCE_MOCK[id ?? 0] ?? []).map((item) => ({
        ...item, title: mockLabel([iranCities[item.id] ?? item.title, item.title]),
      })).concat((foreignCities[id ?? 0] ?? []).map((city) => makeRegion(city, 3)))
    );
  }
  return getRequest<AllProvinceResponse[]>(
    `/fstudent-backend/api/v1/basicInformation/cities/${id}`
  );
};

export const usePreRegistrationCity = (id: number | null) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allResidenceCity", id],
    queryFn: () => getAllCityFn(id),
    enabled: !!id,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};
