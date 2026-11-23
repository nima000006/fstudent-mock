import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useAllRequestCountProfile } from "../../../_api/ProfileApi";
import "./_noRequest.css";

const NoRequest = () => {
  const t = useTranslations("");
  const { data: requestData } = useAllRequestCountProfile();

  
  return (
    <div className="flex flex-col gap-8 p-6 rounded-2xl bg-bg-1">
      <h1 className="text-lg font-bold md:text-xl 2xl:text-2xl">{t("request")}</h1>
      <CustomAlert
        type="info"
        showIcon
        message={t("no_request")}
        description={t("no_request_alert_desc")}
        className="profile-no-request-alert"
        action={
          requestData?.totalCount === 0 ? (
            <Link href={"/study-finder"}>
              <CustomButton size="small" type="primary">
                {t("apply_now")}
              </CustomButton>
            </Link>
          ) : null
        }
      />
    </div>
  );
};

export default NoRequest;
