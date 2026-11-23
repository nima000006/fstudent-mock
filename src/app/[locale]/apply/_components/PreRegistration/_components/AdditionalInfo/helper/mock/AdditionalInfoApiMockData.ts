/** Mock option/list fixtures for Pre-registration Additional Info APIs. */

import type {
  AllMaritalResponse,
  AllProvinceResponse,
  AllReligionResponse,
  CountryResidence,
} from "../../_api/AdditionalInfoApi.types";

export const ALL_RELIGION_RESPONSE_LIST_MOCK: AllReligionResponse[] = [
  { id: 1, title: "اسلام" },
  { id: 2, title: "مسیحیت" },
  { id: 3, title: "یهودیت" },
  { id: 4, title: "سایر" },
  { id: 5, title: "ترجیح می‌دهم نگویم" },
];

export const ALL_RELIGION_RESPONSE_MOCK: AllReligionResponse = ALL_RELIGION_RESPONSE_LIST_MOCK[0];

export const ALL_MARITAL_RESPONSE_LIST_MOCK: AllMaritalResponse[] = [
  { id: 1, title: "مجرد" },
  { id: 2, title: "متاهل" },
  { id: 3, title: "مطلقه" },
  { id: 4, title: "بیوه" },
];

export const ALL_MARITAL_RESPONSE_MOCK: AllMaritalResponse = ALL_MARITAL_RESPONSE_LIST_MOCK[0];

export const ALL_PROVINCE_RESPONSE_LIST_MOCK: AllProvinceResponse[] = [
  {
    id: 101,
    regionType: 2,
    logo: null,
    countryCode: null,
    title: "تهران",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 102,
    regionType: 2,
    logo: null,
    countryCode: null,
    title: "اصفهان",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 103,
    regionType: 2,
    logo: null,
    countryCode: null,
    title: "فارس",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 104,
    regionType: 2,
    logo: null,
    countryCode: null,
    title: "خراسان رضوی",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 105,
    regionType: 2,
    logo: null,
    countryCode: null,
    title: "آذربایجان شرقی",
    description: null,
    latitude: null,
    longitude: null,
  },
];

export const ALL_PROVINCE_RESPONSE_MOCK: AllProvinceResponse = ALL_PROVINCE_RESPONSE_LIST_MOCK[0];

/** Cities keyed by province id. Falls back to Tehran cities. */
export const CITIES_BY_PROVINCE_MOCK: Record<number, AllProvinceResponse[]> = {
  101: [
    {
      id: 1001,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "تهران",
      description: null,
      latitude: null,
      longitude: null,
    },
    {
      id: 1002,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "شهریار",
      description: null,
      latitude: null,
      longitude: null,
    },
    {
      id: 1003,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "ری",
      description: null,
      latitude: null,
      longitude: null,
    },
  ],
  102: [
    {
      id: 1101,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "اصفهان",
      description: null,
      latitude: null,
      longitude: null,
    },
    {
      id: 1102,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "کاشان",
      description: null,
      latitude: null,
      longitude: null,
    },
  ],
  103: [
    {
      id: 1201,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "شیراز",
      description: null,
      latitude: null,
      longitude: null,
    },
    {
      id: 1202,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "مرودشت",
      description: null,
      latitude: null,
      longitude: null,
    },
  ],
  104: [
    {
      id: 1301,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "مشهد",
      description: null,
      latitude: null,
      longitude: null,
    },
  ],
  105: [
    {
      id: 1401,
      regionType: 3,
      logo: null,
      countryCode: null,
      title: "تبریز",
      description: null,
      latitude: null,
      longitude: null,
    },
  ],
};

export const ALL_CITY_RESPONSE_LIST_MOCK: AllProvinceResponse[] = CITIES_BY_PROVINCE_MOCK[101];

export const COUNTRY_RESIDENCE_MOCK: CountryResidence = {
  birthDate: "2000-05-15",
  firstName: "علی",
  genderId: 1,
  genderTitle: "مرد",
  hasRequest: false,
  lastName: "محمدی",
  maritalId: 1,
  maritalTitle: "مجرد",
  middleName: "",
  nationalityId: 1,
  nationalityTitle: "ایرانی",
  parentNationalityId: 1,
  parentNationalityTitle: "ایرانی",
  religionId: 1,
  religionTitle: "اسلام",
  secondaryUpdate: false,
  fatherName: "حسین",
};
