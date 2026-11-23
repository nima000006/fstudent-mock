import { CountryResidence } from "@/app/[locale]/apply/_components/PreRegistration/_components/AdditionalInfo/_api/AdditionalInfoApi.types";

export type IdentityInfoReadOnlyProps = {
  data: CountryResidence;
  loading: boolean;
};
