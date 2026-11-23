import { Progress } from "antd";
import { useTranslations } from "next-intl";
import dayjs from "dayjs";
import {
  IconBarcode,
  IconCalendar,
  IconCertificate,
  IconStudent,
  IconStudyWithBg,
} from "@/app/_components/core/icons/icons";
import FieldBox from "../FieldBox/FieldBox";
import { GetAllRequestResponse } from "../../../_api/profileApi.type";
import RequestStatusProfile from "./RequestStatusProfile/RequestStatusProfile";
import ShowAlertAndSubmitProfile from "./ShowAlertProfile/ShowAlertProfile";
import "./_requestCard.css";

const iconCard = {
  calendarIcon: <IconCalendar viewBox="0 0 16 17" fill="var(--text-50)" stroke="0" />,
  trackingIcon: <IconBarcode viewBox="0 0 24 24" fill="var(--text-50)" stroke="0" />,
  degreeIcon: <IconCertificate viewBox="0 0 16 17" fill="var(--text-50)" stroke="0" />,
  fieldIcon: <IconStudyWithBg viewBox="0 0 68 68" fill="var(--text-50)" stroke="0" />,
  branchIcon: <IconStudent viewBox="0 0 16 17" fill="var(--text-50)" stroke="0" />,
  semesterIcon: <IconCalendar viewBox="0 0 16 17" fill="var(--text-50)" stroke="0" />,
};

const fieldText = {
  DateOfApplication: "date_of_application",
  TrackingCode: "tracking_code",
  Degree: "degree",
  FieldOfStudy: "field_of_study",
  Branch: "branch",
  Semester: "semester",
};

// enum
const status = {
  completionPending: 0,
  reject: 1,
  returned: 2,
  pendingPayment: 3,
  pending: 4,
  pendingInterview: 5,
  accepted: 6,
};

const RequestCard = ({ data }: { data: GetAllRequestResponse }) => {
  const t = useTranslations("");

  //* ================================ Util Functions ================================
  // progress
  // اگر وضعیت بین 0 و 6 باشد یعنی استپ اول هستیم و اگر وضعیت بین 6 تا 9 باشد یعنی استپ دوم از "پراگرس" هستیم
  const calculateStep = () => {
    if (data?.requestStatus < 6) {
      return 1;
    } else if (data?.requestStatus >= 6 && data?.requestStatus < 9) {
      return 2;
    }
    return 0;
  };

  const currentStep = calculateStep();

  //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
  return (
    <section className="flex flex-col gap-8 p-6 rounded-2xl bg-bg-1">
      <div>
        <Progress steps={3} percent={(calculateStep() / 3) * 100} showInfo={false} />

        <span>
          {currentStep === 1
            ? t("apply")
            : currentStep === 2
              ? t("pre_registration")
              : ""}
        </span>
      </div>

      {/* render status box */}
      <div className="flex justify-between">
        <h1 className="text-lg font-bold md:text-xl 2xl:text-2xl">{t("request")}</h1>
        <RequestStatusProfile requestStatus={data?.requestStatus} />
      </div>

      <main className=" grid gap-2 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {/* calendar */}
        <FieldBox
          icon={iconCard?.calendarIcon}
          title={fieldText?.DateOfApplication}
          data={dayjs(data?.dateOfApplication)?.format("YYYY/MM/DD")}
        />

        {/* transaction */}
        <FieldBox
          icon={iconCard?.trackingIcon}
          title={fieldText?.TrackingCode}
          data={data?.requestId}
        />

        {/* degree */}
        <FieldBox
          icon={iconCard?.degreeIcon}
          title={fieldText?.Degree}
          data={data?.degree}
        />

        {/* field of study */}
        <FieldBox
          icon={iconCard?.fieldIcon}
          title={fieldText?.FieldOfStudy}
          data={data?.fieldOfStudy}
        />

        {/* branch */}
        <FieldBox
          icon={iconCard?.branchIcon}
          title={fieldText?.Branch}
          data={data?.branch}
        />

        {/* semester */}
        <FieldBox
          icon={iconCard?.semesterIcon}
          title={fieldText?.Semester}
          data={data?.semester}
        />
      </main>

      {/* show alert component */}
      <ShowAlertAndSubmitProfile data={data} status={status} />
    </section>
  );
};
export default RequestCard;
