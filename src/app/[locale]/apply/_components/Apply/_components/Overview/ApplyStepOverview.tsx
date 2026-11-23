import { useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconSealCheck } from "@/app/_components/core/icons/icons";
import SingleVerticalItem from "@/app/_components/pageComponents/_shared/SingleVerticalItem/SingleVerticalItem";
import { useFinalizeRequest, useGetPreview } from "./_api/applyStepOverview";
import { useSearchParams } from "next/navigation";
import Div from "@/app/_components/core/Div/Div";
import CustomUploader from "@/app/_components/core/antdComponents/CustomUploader/CustomUploader";
import { Form, UploadFile } from "antd";
import useAlert from "@/hooks/useAlert/useAlert";
import { useRouter } from "@/i18n/routing";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";

const ApplyStepOverview = ({ prev }: { prev: () => void }) => {
  const t = useTranslations();
  const params = useSearchParams();
  const infoId = params?.get("info");
  const router = useRouter();
  const { message } = useAlert();

  const [degreeFileList, setDegreeFileList] = useState<UploadFile[]>([]);

  const [transcript, setTranscript] = useState<UploadFile[]>([]);

  const [firstPassportPage, setFirstPassportPage] = useState<UploadFile[]>([]);

  const [passportPhoto, setPassportPhoto] = useState<UploadFile[]>([]);

  const [cv, setCv] = useState<UploadFile[]>([]);

  const [sop, setSop] = useState<UploadFile[]>([]);

  const [preUniversity, setPreUniversity] = useState<UploadFile[]>([]);

  const [residenceCertificate, setResidenceCertificate] = useState<UploadFile[]>([]);

  const { data, isFetching, isSuccess } = useGetPreview({ id: infoId as string });
  const { submit, isPending: isFinalizationPending } = useFinalizeRequest({
    onError,
    onSuccess,
  });

  // this part is buggy, and it never gets refreshed
  useEffect(() => {
    if (isSuccess) {
      setDegreeFileList([
        {
          uid: data?.files?.degreeCertificate || "",
          name: data?.files?.degreeCertificate || "",
          status: "done",
          url: data?.files?.degreeCertificate,
        },
      ]);
      setTranscript([
        {
          uid: data?.files?.transcriptCertificate || "",
          name: data?.files?.transcriptCertificate || "",
          status: "done",
          url: data?.files?.transcriptCertificate,
        },
      ]);
      setFirstPassportPage([
        {
          uid: data?.files?.Passport || "",
          name: data?.files?.Passport || "",
          status: "done",
          url: data?.files?.Passport,
        },
      ]);
      setPassportPhoto([
        {
          uid: data?.files?.passportPhoto || "",
          name: data?.files?.passportPhoto || "",
          status: "done",
          url: data?.files?.passportPhoto,
        },
      ]);
      setCv([
        {
          uid: data?.files?.cv || "",
          name: data?.files?.cv || "",
          status: "done",
          url: data?.files?.cv,
        },
      ]);
      setSop([
        {
          uid: data?.files?.sop || "",
          name: data?.files?.sop || "",
          status: "done",
          url: data?.files?.sop,
        },
      ]);
      setPreUniversity([
        {
          uid: data?.files?.preUniversityCertificate || "",
          name: data?.files?.preUniversityCertificate || "",
          status: "done",
          url: data?.files?.preUniversityCertificate,
        },
      ]);
      setResidenceCertificate([
        {
          uid: data?.files?.residenceCertificate || "",
          name: data?.files?.residenceCertificate || "",
          status: "done",
          url: data?.files?.residenceCertificate,
        },
      ]);
    }
  }, [isSuccess, isFetching]);

  function onError(error: any) {
    message.error(error?.message);
  }

  // onSuccess
  async function onSuccess() {
    message.success(t("request_finalized_successfully"));
    router?.push("/profile");
  }

  // onSubmitClickHandler
  const onSubmitClickHandler = () => {
    if (infoId) {
      submit({ id: infoId });
    }
  };

  return (
    <Div
      loading={isFetching}
      className="flex flex-col grow gap-6 md:gap-8 2xl:gap-10 md:p-4 2xl:p-6 bg-bg-0 rounded-3xl w-full"
    >
      {/* title */}
      <div className="flex items-center justify-stretch gap-2">
        <IconSealCheck
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="var(--primary-500)"
          stroke="0"
        />
        <hr className="min-h-12 w-[1px] bg-text-300 " />
        <h5 className="text-text-50 text-lg md:text-xl 2xl:text-2xl">{t("overview")}</h5>
      </div>
      {/* Your identity information */}
      <div className="flex flex-col gap-3 2xl:gap-4">
        <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl">
          {t("your_identity_information")}
        </h5>
        <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
          <SingleVerticalItem title="first_name" value={data?.firstName} />
          <SingleVerticalItem title="last_name" value={data?.lastName} />
          <SingleVerticalItem title="middle_name" value={data?.middleName} />
          <SingleVerticalItem title="gender" value={data?.gender} />
          <SingleVerticalItem title="date_of_birth" value={data?.birthDate} />
          <SingleVerticalItem title="nationality" value={data?.countryRequest} />
        </div>
      </div>
      {/* You are applying for following */}
      <div className="flex flex-col gap-3 2xl:gap-4">
        <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl">
          {t("you_are_applying_for_following")}
        </h5>
        <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
          <SingleVerticalItem title="degree" value={data?.degreeCourseRequest} />
          <SingleVerticalItem title="field_of_study" value={data?.fieldCourseRequest} />
          <SingleVerticalItem title="branch" value={data?.branchCourseRequest} />
          <SingleVerticalItem title="semester" value={data?.semesterCourseRequest} />
        </div>
      </div>
      {/* Your Academic Information */}
      <div className="flex flex-col gap-3 2xl:gap-4">
        <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl">
          {t("your_academic_information")}
        </h5>
        <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
          <SingleVerticalItem title="degree" value={data?.degreeRequest} />
          <SingleVerticalItem title="field_of_study" value={data?.fieldRequest} />
          <SingleVerticalItem title="country_of_study" value={data?.countryRequest} />
          <SingleVerticalItem title="gpa" value={data?.gpaRequest?.toString()} />
          <SingleVerticalItem
            title="issuing_institution"
            value={data?.issuingInstitutionRequest}
          />
        </div>
      </div>
      {/* Citizenship & residence */}
      <div className="flex flex-col gap-3 2xl:gap-4">
        <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl">
          {t("citizenship_residence")}
        </h5>
        <div className="grid grid-cols-1 2xl:grid-cols-3 gap-3 2xl:gap-4">
          <SingleVerticalItem title="citizenship" value={data?.citizenshipRequest} />
          <SingleVerticalItem
            title="country_of_residence"
            value={data?.countryOfResidenceRequest}
          />
          <SingleVerticalItem
            title="passport_number"
            value={data?.passportNumberRequest}
          />
        </div>
      </div>
      {/* Uploaded Documents */}
      <div className="flex flex-col gap-3 2xl:gap-4">
        <h5 className="text-info-500 text-base md:text-lg 2xl:text-xl">
          {t("uploaded_documents")}
        </h5>
        <div>
          {/* !// write upload items */}
          <Form
            layout="vertical"
            className="grid grid-cols-1 gap-3 2xl:gap-4 2xl:grid-cols-3 center"
          >
            {degreeFileList.length > 0 && degreeFileList[0]?.url && (
              <CustomUploader
                maxCount={1}
                fileList={degreeFileList}
                setFileList={setDegreeFileList}
                name="degreeCertificate"
                hasUploaderIcon={false}
                label={t("degree_certificate")}
                isReadOnly={true}
              />
            )}
            {transcript.length > 0 && transcript[0]?.url && (
              <CustomUploader
                fileList={transcript}
                setFileList={setTranscript}
                name="transcript"
                hasUploaderIcon={false}
                label={t("transcript")}
                isDisabled={transcript?.length >= 1}
                isReadOnly={true}
              />
            )}
            {firstPassportPage.length > 0 && firstPassportPage[0]?.url && (
              <CustomUploader
                fileList={firstPassportPage}
                setFileList={setFirstPassportPage}
                name="passportFirstPage"
                hasUploaderIcon={false}
                label={t("first_passport_page")}
                isReadOnly={true}
              />
            )}
            {passportPhoto.length > 0 && passportPhoto[0]?.url && (
              <CustomUploader
                fileList={passportPhoto}
                setFileList={setPassportPhoto}
                name="passportPhoto"
                hasUploaderIcon={false}
                label={t("passport-sized")}
                isReadOnly={true}
              />
            )}

            {cv.length > 0 && cv[0]?.url && (
              <CustomUploader
                fileList={cv}
                setFileList={setCv}
                name="cv"
                hasUploaderIcon={false}
                label={t("cv")}
                isReadOnly={true}
              />
            )}
            {sop.length > 0 && sop[0]?.url && (
              <CustomUploader
                fileList={sop}
                setFileList={setSop}
                name="sop"
                hasUploaderIcon={false}
                label={t("sop")}
                isReadOnly={true}
              />
            )}
            {preUniversity.length > 0 && preUniversity[0]?.url && (
              <CustomUploader
                fileList={preUniversity}
                setFileList={setPreUniversity}
                name="preUniversity"
                hasUploaderIcon={false}
                label={t("preUniversity")}
                isReadOnly={true}
              />
            )}
            {residenceCertificate.length > 0 && residenceCertificate[0]?.url && (
              <CustomUploader
                fileList={residenceCertificate}
                setFileList={setResidenceCertificate}
                name="residenceCertificate"
                hasUploaderIcon={false}
                label={t("residenceCertificate")}
                isReadOnly={true}
              />
            )}
          </Form>
        </div>
      </div>
      {/* buttons */}
      <div className="flex justify-between">
        <CustomButton
          icon={<LeftOrRightArrowIcon position="left" />}
          iconPosition="start"
          onClick={prev}
        >
          {t("back")}
        </CustomButton>
        <CustomButton
          icon={<LeftOrRightArrowIcon position="right" />}
          iconPosition="end"
          // todo[Atefeh]: uncomment when connect to api
          // disabled
          loading={isFinalizationPending}
          onClick={onSubmitClickHandler}
          type="primary"
        >
          {t("confirm")}
        </CustomButton>
      </div>
    </Div>
  );
};

export default ApplyStepOverview;
