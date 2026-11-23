/** Mock country options for register / identity nationality select. */

export type CountryModel = {
  id: number;
  regionType: number;
  logo: null;
  countryCode: string;
  title: string;
  description: null;
  latitude: null;
  longitude: null;
};

export const COUNTRY_MODEL_LIST_MOCK: CountryModel[] = [
  {
    id: 10,
    regionType: 1,
    logo: null,
    countryCode: "IR",
    title: "ایران",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 11,
    regionType: 1,
    logo: null,
    countryCode: "TR",
    title: "ترکیه",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 12,
    regionType: 1,
    logo: null,
    countryCode: "AE",
    title: "امارات متحده عربی",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 13,
    regionType: 1,
    logo: null,
    countryCode: "DE",
    title: "آلمان",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 14,
    regionType: 1,
    logo: null,
    countryCode: "IQ",
    title: "عراق",
    description: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 15,
    regionType: 1,
    logo: null,
    countryCode: "AF",
    title: "افغانستان",
    description: null,
    latitude: null,
    longitude: null,
  },
];

export const COUNTRY_MODEL_MOCK: CountryModel = COUNTRY_MODEL_LIST_MOCK[0];
