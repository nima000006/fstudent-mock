import { USE_MOCK } from "@/configs/global";
/* eslint-disable @typescript-eslint/no-unused-expressions */
import { useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import CustomAlert from "@/app/_components/core/antdComponents/CustomAlert/CustomAlert";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconFileArrowUp, IconPlusOutline } from "@/app/_components/core/icons/icons";
import CustomUploader from "@/app/_components/core/antdComponents/CustomUploader/CustomUploader";
import { Form } from "antd";
import { CUSTOM_REQUIRED_RULE } from "@/lib/validationSchema";
import { UploadChangeParam, UploadFile } from "antd/es/upload";
import useAlert from "@/hooks/useAlert/useAlert";
import {
  FILE_TYPE_NOT_SUPPORTED,
  isImageFormatValid,
  isImageSizeValid,
  SIZE_EXCEED_ERROR,
  uploadFileType,
} from "@/app/_components/core/antdComponents/CustomUploader/_shared/config";
import {
  useAddFilesToRequest,
  useGetRequestFiles,
  useGetRequiredFiles,
  useUploadFile,
} from "./_api/uploadingApplyDocument";
import { useSearchParams } from "next/navigation";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";
import Div from "@/app/_components/core/Div/Div";

const UploadingApplyDocument = ({
  next,
  prev,
}: {
  next: () => void;
  prev: () => void;
}) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const params = useSearchParams();
  const { message } = useAlert();
  // const id = params?.get("id");
  const infoId = params?.get("info");

  const [degreeFileList, setDegreeFileList] = useState<any[]>([]);
  const [degreeFileName, setDegreeFileName] = useState<number>();

  const [transcript, setTranscript] = useState<any[]>([]);
  const [transcriptName, setTranscriptName] = useState<number>();

  const [firstPassportPage, setFirstPassportPage] = useState<any[]>([]);
  const [firstPassportPageName, setFirstPassportPageName] = useState<number>();

  const [passportPhoto, setPassportPhoto] = useState<any[]>([]);
  const [passportPhotoName, setPassportPhotoName] = useState<number>();

  const [cv, setCv] = useState<any[]>([]);
  const [cvName, setCvName] = useState<number>();

  const [sop, setSop] = useState<any[]>([]);
  const [sopName, setSopName] = useState<number>();

  const [preUniversity, setPreUniversity] = useState<any[]>([]);
  const [preUniversityName, setPreUniversityName] = useState<number>();

  const [residenceCertificate, setResidenceCertificate] = useState<any[]>([]);
  const [residenceCertificateName, setResidenceCertificateName] = useState<number>();

  const { isPending, submit } = useUploadFile({});

  const { isPending: isAddFilesPending, submit: submitAddFiles } = useAddFilesToRequest({
    onSuccess: onSuccess,
  });

  const { data, isFetching, isSuccess } = useGetRequestFiles(infoId);
  const {
    data: requiredData,
    isFetching: isRequiredDataFetching,
    // isSuccess: isRequiredDataSuccess,
  } = useGetRequiredFiles(infoId);

  //? ================================ Effects ================================

  useEffect(() => {
    if (isSuccess) {
      // DEGREE FILES
      const degreeFile = data?.find((item) => item?.fileType === "degreeCertificate");
      setDegreeFileName(degreeFile?.id);
      degreeFile?.url
        ? setDegreeFileList([
            {
              uid: degreeFile?.url,
              name: degreeFile?.url,
              status: "done",
              url: degreeFile?.url,
            },
          ])
        : setDegreeFileList([]);

      // TRANSCRIPT FILES
      const transcriptFile = data?.find(
        (item) => item?.fileType === "transcriptCertificate"
      );
      setTranscriptName(transcriptFile?.id);
      transcriptFile?.url
        ? setTranscript([
            {
              uid: transcriptFile?.url,
              name: transcriptFile?.url,
              status: "done",
              url: transcriptFile?.url,
            },
          ])
        : setTranscript([]);

      // PASSPORT FILES
      const firstPassportPageFile = data?.find((item) => item?.fileType === "Passport");
      firstPassportPageFile?.url
        ? setFirstPassportPage([
            {
              uid: firstPassportPageFile?.url,
              name: firstPassportPageFile?.url,
              status: "done",
              url: firstPassportPageFile?.url,
            },
          ])
        : setFirstPassportPage([]);
      setFirstPassportPageName(firstPassportPageFile?.id);

      // PASSPORT PHOTO FILES
      const passportPhotoFile = data?.find((item) => item?.fileType === "passportPhoto");
      setPassportPhotoName(passportPhotoFile?.id);
      passportPhotoFile?.url
        ? setPassportPhoto([
            {
              uid: passportPhotoFile?.url,
              name: passportPhotoFile?.url,
              status: "done",
              url: passportPhotoFile?.url,
            },
          ])
        : setPassportPhoto([]);

      // SOP FILES
      const sopFile = data?.find((item) => item?.fileType === "Statement.of.Purpose");
      setSopName(sopFile?.id);
      sopFile?.url
        ? setSop([
            {
              uid: sopFile?.url,
              name: sopFile?.url,
              status: "done",
              url: sopFile?.url,
            },
          ])
        : setSop([]);
      // CV FILES
      const cvFile = data?.find((item) => item?.fileType === "resume");
      setCvName(cvFile?.id);
      cvFile?.url
        ? setCv([
            {
              uid: cvFile?.url,
              name: cvFile?.url,
              status: "done",
              url: cvFile?.url,
            },
          ])
        : setCv([]);

      // RESIDENCE FILES
      const residenceFile = data?.find(
        (item) => item?.fileType === "residenceCertificate"
      );
      setResidenceCertificateName(residenceFile?.id);
      residenceFile?.url
        ? setResidenceCertificate([
            {
              uid: residenceFile?.url,
              name: residenceFile?.url,
              status: "done",
              url: residenceFile?.url,
            },
          ])
        : setResidenceCertificate([]);

      // PRE UNIVERSITY FILES
      const preUniversityFile = data?.find(
        (item) => item?.fileType === "pre.university.certificate"
      );
      setPreUniversityName(preUniversityFile?.id);
      preUniversityFile?.url
        ? setPreUniversity([
            {
              uid: preUniversityFile?.url,
              name: preUniversityFile?.url,
              status: "done",
              url: preUniversityFile?.url,
            },
          ])
        : setPreUniversity([]);

      form.setFieldsValue({
        degreeCertificate: degreeFile?.url,
        transcript: transcriptFile?.url,
        passportPhoto: passportPhotoFile?.url,
        passportFirstPage: firstPassportPageFile?.url,
        preUniversity: preUniversityFile?.url,
        cv: cvFile?.url,
        sop: sopFile?.url,
        residenceCertificate: residenceFile?.url,
      });
    }
  }, [isFetching]);

  function onSuccess() {
    next();
  }

  // onUploadFileChange
  const onUploadFileChange = async (
    image: UploadChangeParam<any>,
    fileTypeId: string,
    setImage: React.Dispatch<React.SetStateAction<number | undefined>>,
    imageListSetter?: React.Dispatch<React.SetStateAction<UploadFile<any>[]>>
  ) => {
    const formData = new FormData();
    formData.append("file", image?.file as any);
    // formData.append("typeFileId", "1" as any);

    const isFileFormatCorrect = isImageFormatValid({ fileFormat: image?.file?.type });
    if (!isFileFormatCorrect) {
      return message.error(t(FILE_TYPE_NOT_SUPPORTED));
    }

    const isUploadable = isImageSizeValid({ fileSize: image?.file?.size });
    if (!isUploadable) {
      return message.error(t(SIZE_EXCEED_ERROR));
    }

    // console.log({ file: formData?.get("file") });
    // return console.log({ typeFileId: formData?.get("typeFileId") });
    // const res = await fetch(
    //   `${API_URL}/fstudentback/api/v1/file/uploadFile?typeFileId=0`,
    //   {
    //     method: "POST",
    //     body: formData,
    //     headers: {
    //       Authorization: `Bearer ${session?.data?.accessToken}`,
    //     },
    //   }
    // );
    // console.log({ res });

    submit(
      { formData, typeFileId: fileTypeId },
      {
        onSuccess: (response: number) => {
          setImage(response);
          message.success("File uploaded successfully!");
        },
        onError: () => {
          imageListSetter?.([]); // Reset file list on error
          setImage(0); // Reset file name on error
        },
      }
    );
    // uploadFile(formData)
    //   .unwrap()
    //   .then((response) => onUploadFileSuccess({ response, setImage }))
    //   .catch(() => {
    //     imageListSetter?.([]);
    //     setImage?.("");
    //   });
  };

  // onNextClickHandler
  const onNextClickHandler = async () => {
    if (USE_MOCK && infoId) {
      // Mock requests are testable without anyone uploading identity documents.
      submitAddFiles({ files: [1, 2, 3, 4, 6, 7, 8, 9], requestId: +infoId });
      return;
    }
    await form.validateFields();
    const files = [
      degreeFileName,
      transcriptName,
      firstPassportPageName,
      passportPhotoName,
      cvName,
      sopName,
      residenceCertificateName,
      preUniversityName,
    ].filter((item) => {
      if (item) {
        return item;
      }
    });

    if (infoId)
      await submitAddFiles({
        files: files as number[],
        requestId: +infoId,
      });
  };

  return (
    <div className="flex flex-col grow gap-6 md:gap-8 2xl:gap-10 md:p-4 2xl:p-6 bg-bg-0 rounded-3xl w-full">
      {/* title */}
      <div className="flex items-center gap-2">
        <IconFileArrowUp
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="var(--primary-500)"
          stroke="0"
        />
        <hr className="min-h-12 w-[1px] bg-text-300 " />
        <h5 className="text-text-50 text-lg md:text-xl 2xl:text-2xl font-bold">
          {t("uploading_documents")}
        </h5>
      </div>
      {/* alert */}
      <CustomAlert
        message={t("please_consider")}
        description={t(USE_MOCK ? "demo_documents_description" : "apply_uploading_document_description")}
        showIcon
        type="warning"
        closeIcon
      />
      <Div loading={isRequiredDataFetching}>
        {/* uploading */}
        <Form
          layout="vertical"
          className="grid grid-cols-1 gap-3 2xl:gap-4 2xl:grid-cols-3"
          form={form}
          scrollToFirstError={true}
        >
          {/* DEGREE  */}
          {requiredData?.degree?.shouldShow && (
            <CustomUploader
              fileList={degreeFileList}
              setFileList={setDegreeFileList}
              name="degreeCertificate"
              uploaderText={
                <div className="flex flex-col gap-2 items-center">
                  <span>
                    <IconPlusOutline />
                  </span>
                  <span>{t("upload")}</span>
                </div>
              }
              // isReadOnly={degreeFileList?.length >= 1}
              isReadOnly={degreeFileList?.length >= 1}
              hasUploaderIcon={false}
              label={t("degree_certificate")}
              rules={[CUSTOM_REQUIRED_RULE(t("please-add-degree-certificate"))]}
              isDisabled={degreeFileList?.length >= 1}
              isDataLoading={isPending || isFetching}
              imageSetter={setDegreeFileName}
              form={form}
              onChange={(e) =>
                onUploadFileChange(
                  e,
                  uploadFileType?.degree,
                  setDegreeFileName,
                  setDegreeFileList
                )
              }
            />
          )}

          {/* TRANSCRIPT */}
          {requiredData?.transcript?.shouldShow && (
            <CustomUploader
              fileList={transcript}
              setFileList={setTranscript}
              name="transcript"
              uploaderText={
                <div className="flex flex-col gap-2 items-center ">
                  <span>
                    <IconPlusOutline />
                  </span>
                  <span>{t("Upload")}</span>
                </div>
              }
              isReadOnly={transcript?.length >= 1}
              hasUploaderIcon={false}
              label={t("transcript")}
              rules={[CUSTOM_REQUIRED_RULE(t("please-add-transcript"))]}
              isDisabled={transcript?.length >= 1}
              isDataLoading={isPending || isFetching}
              imageSetter={setTranscriptName}
              form={form}
              onChange={(e) =>
                onUploadFileChange(
                  e,
                  uploadFileType?.transcript,
                  setTranscriptName,
                  setTranscript
                )
              }
            />
          )}

          {/* FIRST PAGE OF PASSPORT  */}
          {requiredData?.passport?.shouldShow && (
            <CustomUploader
              fileList={firstPassportPage}
              setFileList={setFirstPassportPage}
              name="passportFirstPage"
              uploaderText={
                <div className="flex flex-col gap-2 items-center">
                  <span>
                    <IconPlusOutline />
                  </span>
                  <span>{t("Upload")}</span>
                </div>
              }
              isReadOnly={firstPassportPage?.length >= 1}
              hasUploaderIcon={false}
              label={t("first_passport_page")}
              rules={[CUSTOM_REQUIRED_RULE(t("please-add-first-page-of-passport"))]}
              isDisabled={firstPassportPage?.length >= 1}
              isDataLoading={isPending || isFetching}
              imageSetter={setFirstPassportPageName}
              form={form}
              onChange={(e) =>
                onUploadFileChange(
                  e,
                  uploadFileType?.passport,
                  setFirstPassportPageName,
                  setFirstPassportPage
                )
              }
            />
          )}

          {/* PASSPORT PHOTO  */}
          {requiredData?.passportPhoto?.shouldShow && (
            <CustomUploader
              fileList={passportPhoto}
              setFileList={setPassportPhoto}
              name="passportPhoto"
              uploaderText={
                <div className="flex flex-col gap-2 items-center">
                  <span>
                    <IconPlusOutline />
                  </span>
                  <span>{t("Upload")}</span>
                </div>
              }
              isReadOnly={passportPhoto?.length >= 1}
              hasUploaderIcon={false}
              label={t("passport-sized")}
              rules={[CUSTOM_REQUIRED_RULE(t("please-add-passport-size-photo"))]}
              isDisabled={passportPhoto?.length >= 1}
              isDataLoading={isPending || isFetching}
              imageSetter={setPassportPhotoName}
              form={form}
              onChange={(e) =>
                onUploadFileChange(
                  e,
                  uploadFileType?.photo,
                  setPassportPhotoName,
                  setPassportPhoto
                )
              }
            />
          )}

          {/* CV */}
          {requiredData?.cv?.shouldShow && (
            <CustomUploader
              fileList={cv}
              setFileList={setCv}
              name="cv"
              uploaderText={
                <div className="flex flex-col gap-2 items-center ">
                  <span>
                    <IconPlusOutline />
                  </span>
                  <span>{t("Upload")}</span>
                </div>
              }
              isReadOnly={cv?.length >= 1}
              hasUploaderIcon={false}
              label={t("cv")}
              rules={[CUSTOM_REQUIRED_RULE(t("please-add-cv"))]}
              isDisabled={cv?.length >= 1}
              isDataLoading={isPending || isFetching}
              imageSetter={setCvName}
              form={form}
              onChange={(e) =>
                onUploadFileChange(e, uploadFileType?.cv, setCvName, setCv)
              }
            />
          )}

          {/* SOP */}
          {requiredData?.sop?.shouldShow && (
            <CustomUploader
              fileList={sop}
              setFileList={setSop}
              name="sop"
              uploaderText={
                <div className="flex flex-col gap-2 items-center ">
                  <span>
                    <IconPlusOutline />
                  </span>
                  <span>{t("Upload")}</span>
                </div>
              }
              isReadOnly={sop?.length >= 1}
              hasUploaderIcon={false}
              label={t("sop")}
              form={form}
              rules={[CUSTOM_REQUIRED_RULE(t("please-add-sop"))]}
              isDisabled={sop?.length >= 1}
              isDataLoading={isPending || isFetching}
              imageSetter={setSopName}
              onChange={(e) =>
                onUploadFileChange(e, uploadFileType?.sop, setSopName, setSop)
              }
            />
          )}

          {/* PRE UNIVERSITY CERTIFICATE */}
          {requiredData?.preUniversityCertificate?.shouldShow && (
            <CustomUploader
              fileList={preUniversity}
              setFileList={setPreUniversity}
              name="preUniversity"
              uploaderText={
                <div className="flex flex-col gap-2 items-center ">
                  <span>
                    <IconPlusOutline />
                  </span>
                  <span>{t("Upload")}</span>
                </div>
              }
              isReadOnly={preUniversity?.length >= 1}
              hasUploaderIcon={false}
              label={t("preUniversity")}
              isDisabled={preUniversity?.length >= 1}
              isDataLoading={isPending || isFetching}
              imageSetter={setPreUniversityName}
              form={form}
              onChange={(e) =>
                onUploadFileChange(
                  e,
                  uploadFileType?.preUniversityCertificate,
                  setPreUniversityName,
                  setPreUniversity
                )
              }
            />
          )}

          {/* RESIDENT CERTIFICATE */}
          {requiredData?.residenceCertificate?.shouldShow && (
            <CustomUploader
              fileList={residenceCertificate}
              setFileList={setResidenceCertificate}
              name="residenceCertificate"
              uploaderText={
                <div className="flex flex-col gap-2 items-center ">
                  <span>
                    <IconPlusOutline />
                  </span>
                  <span>{t("Upload")}</span>
                </div>
              }
              isReadOnly={residenceCertificate?.length >= 1}
              hasUploaderIcon={false}
              label={t("residenceCertificate")}
              rules={[CUSTOM_REQUIRED_RULE(t("please-add-residenceCertificate"))]}
              isDisabled={residenceCertificate?.length >= 1}
              isDataLoading={isPending || isFetching}
              imageSetter={setResidenceCertificateName}
              form={form}
              onChange={(e) =>
                onUploadFileChange(
                  e,
                  uploadFileType?.residentCertificate,
                  setResidenceCertificateName,
                  setResidenceCertificate
                )
              }
            />
          )}
        </Form>
      </Div>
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
          // todo[Atefeh]: uncomment when connect to api
          // disabled
          iconPosition="end"
          onClick={onNextClickHandler}
          loading={isAddFilesPending}
          type="primary"
        >
          {t(USE_MOCK ? "demo_use_sample_documents" : "next_step")}
        </CustomButton>
      </div>
    </div>
  );
};

export default UploadingApplyDocument;
