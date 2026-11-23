import { Empty } from "antd";
import Div from "../../Div/Div";
import "./_customEmpty.css";
import { useTranslations } from "next-intl";

type CustomEmptyProps = {
  loading?: boolean;
  description?: React.ReactNode;
};

const CustomEmpty = ({ loading, description = "no_data" }: CustomEmptyProps) => {
  const t = useTranslations();
  return (
    <Div loading={loading}>
      <Empty className="empty-container" description={t(description)} />
    </Div>
  );
};

export default CustomEmpty;
