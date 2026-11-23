import Div from "@/app/_components/core/Div/Div";
import SingleVerticalItem from "../../../../../_components/pageComponents/_shared/SingleVerticalItem/SingleVerticalItem";
import { IdentityInfoReadOnlyProps } from "./identityInfoReadOnly.types";

const IdentityInfoReadOnly = ({ data, loading }: IdentityInfoReadOnlyProps) => {
  return (
    <Div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8" loading={loading}>
      <SingleVerticalItem title="nationality" value={data?.nationalityTitle} />
      <SingleVerticalItem title="first_name" value={data?.firstName} />
      <SingleVerticalItem title="last_name" value={data?.lastName} />
      <SingleVerticalItem title="middle_name" value={data?.middleName} />
      <SingleVerticalItem title="gender" value={data?.genderTitle} />
      <SingleVerticalItem title="date_of_birth" value={data?.birthDate} />
    </Div>
  );
};
export default IdentityInfoReadOnly;
