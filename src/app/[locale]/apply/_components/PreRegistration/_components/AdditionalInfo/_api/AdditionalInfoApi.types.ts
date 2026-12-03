import { FormInstance } from "antd";

export type AdditionalInfoProps={
  data:CountryResidence | undefined;
  countryResidenceLoading:boolean;
  next: () => void;
  outerStepPrev: () => void;
  form: FormInstance<AdditionalFormType>
}

type SelectType = {
    label: string;
    title: string;
    value: string;
    key: number;
    item: {
      title: string;
      value: string;
      id: number;
    };
    code: number;
  };

  type IdTitle={
    title: string,
    id: number
  }

export type AdditionalFormType = {
 maritalStatus: SelectType;
  religion: SelectType;
  fatherName: string;
  fatherNationality: SelectType;
  province: SelectType;
  residenceCity: SelectType;
  postalCode: string;
  residentialAddress: string;
  saorgCode:string
};

export type AllReligionResponse=IdTitle

export type AllMaritalResponse=IdTitle


export type  CountryResidence ={
  birthDate: string,
  firstName: string,
  genderId: number,
  genderTitle: string,
  hasRequest: boolean,
  lastName: string,
  maritalId: number,
  maritalTitle: string,
  middleName: string,
  residenceRegionId?: number;
  residenceRegionTitle?: string;
  nationalityId: number ,
  nationalityTitle: string,
  parentNationalityId: number,
  parentNationalityTitle: string,
  religionId: number,
  religionTitle: string,
  secondaryUpdate: boolean,
  fatherName:string,
}

export type AllProvinceResponse={
  id: number,
  regionType: number,
  logo: null,
  countryCode: null,
  title: string,
  description: null,
  latitude: null,
  longitude: null
}