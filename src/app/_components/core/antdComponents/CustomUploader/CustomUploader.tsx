"use client";
import React, { ReactNode, useState } from "react";
import { Button, ColProps, Form, Upload, UploadFile } from "antd";
import UploadOutlined from "@ant-design/icons/UploadOutlined";
import DeleteOutlined from "@ant-design/icons/DeleteOutlined";
import { RcFile } from "antd/es/upload";
import { FormLabelAlign, NamePath, Store } from "antd/es/form/interface";
import { LabelTooltipType } from "antd/es/form/FormItemLabel";
import { FeedbackIcons } from "antd/es/form/FormItem";
import { ItemRender, UploadChangeParam } from "antd/es/upload/interface";
import { FormInstance, Rule } from "antd/es/form";
import { PercentCrop, PixelCrop, ReactCropState } from "react-image-crop";
import Image from "next/image";
import { imageCropperType } from "../ImageCropperModal/@types/@imageCropperModal";
import useAlert from "@/hooks/useAlert/useAlert";
import CustomTooltip from "../CustomTooltip/CustomTooltip";
import ImageCropperModal from "../ImageCropperModal/ImageCropperModal";
import Div from "../../Div/Div";
import {
  ARE_YOU_SURE_TO_DELETE,
  FILE_TYPE_NOT_SUPPORTED,
  getFileType,
  SIZE_EXCEED_ERROR,
} from "./_shared/config";
import { useTranslations } from "next-intl";
import ConfirmationModalWithContent from "../../ConfirmationModalWithContent/ConfirmationModalWithContent";
import ImagePreview, { RawUploadFileType } from "./_shared/imageUtils/imageUtils";
import "./_customUploader.css";

type FileType = {
  uid: string;
  name: string;
  status: string;
  url: string;
  extension: string;
  relativeUrl: string;
};

type CustomUploaderProps = React.ComponentProps<typeof Upload> & {
  imageSetter?: React.Dispatch<React.SetStateAction<number | undefined>>;
  setFileList: React.Dispatch<React.SetStateAction<UploadFile<any>[]>>;
  fileList: UploadFile<any>[];
  isDisabled?: boolean;
  form?: FormInstance<any>;
  isUploadFileLoading?: boolean;
  isDataLoading?: boolean;
  isReadOnly?: boolean;
  uploaderText?: React.ReactNode;
  classNameOuterDiv?: string;
  validFileFormat?: string[];
  UploadSizeLimitConfig?: {
    size?: number;
    text?: string;
    isActive?: boolean;
    sizeUnit?: "MB" | "KB";
  };

  //
  onChange?: (info: UploadChangeParam<UploadFile<any>>) => void;

  //Form Item props
  rules?: Rule[];
  label?: React.ReactNode;
  help?: React.ReactNode;
  colon?: boolean;
  multiple?: boolean;
  hasNullText?: boolean;
  hasUploaderIcon?: boolean;
  valuePropName?: string;
  name?: string;
  className?: string;
  dependencies?: NamePath[];
  validateStatus?: "" | "success" | "warning" | "error" | "validating" | undefined;
  validateFirst?: boolean | "parallel" | undefined;
  validateDebounce?: number | undefined;
  trigger?: string | undefined;
  validateTrigger?: string | false | string[] | undefined;
  tooltip?: LabelTooltipType;
  required?: boolean;
  preserve?: boolean;
  noStyle?: boolean;
  hidden?: boolean;
  normalize?: ((value: any, prevValue: any, allValues: Store) => any) | undefined;
  messageVariables?: Record<string, string>;
  labelCol?: ColProps;
  labelAlign?: FormLabelAlign;
  initialValue?: any;
  hasFeedback?:
    | boolean
    | {
        icons: FeedbackIcons;
      };
  getValueProps?: (value: any) => Record<string, unknown>;
  getValueFromEvent?: (...args: any) => any;
  extra?: ReactNode;
  //
  locked?: boolean;
  aspectRatio?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  keepSelection?: boolean;
  isCropperDisabled?: boolean;
  cropperClassName?: string;
  style?: React.CSSProperties;
  onComplete?: (crop: PixelCrop, percentCrop: PercentCrop) => void;
  onDragStart?: (e: PointerEvent) => void;
  onDragEnd?: (e: PointerEvent) => void;
  renderSelectionAddon?: (state: ReactCropState) => React.ReactNode;
  ruleOfThirds?: boolean;
  circularCrop?: boolean;
  hasVerticalLabel?: boolean;
};
type DeleteConfirmModalProps = {
  isOpen: boolean;
  fileInfo: Partial<FileType>;
};
const CustomUploader = ({
  multiple = false,
  imageSetter,
  fileList,
  setFileList,
  form,
  isUploadFileLoading,
  isDataLoading,
  uploaderText = "upload",
  isReadOnly = true,
  hasUploaderIcon = true,
  isDisabled,
  UploadSizeLimitConfig = {
    size: 2,
    text: "max_upload_limit",
    isActive: true,
    sizeUnit: "MB",
  },
  validFileFormat = ["image/png", "image/jpeg", "image/jpg"],
  hasNullText = false,
  classNameOuterDiv,
  //Form Item props
  name,
  rules,
  label,
  colon = false,
  dependencies,
  valuePropName,
  validateStatus,
  validateFirst = false,
  validateDebounce,
  trigger,
  validateTrigger,
  tooltip,
  // required = false,
  preserve = true,
  noStyle = false,
  normalize,
  messageVariables,
  labelCol,
  labelAlign = "right",
  initialValue,
  hidden = false,
  help,
  getValueProps,
  hasFeedback = false,
  getValueFromEvent,
  className,
  extra,
  onChange,
  aspectRatio,
  circularCrop,
  isCropperDisabled,
  keepSelection,
  locked,
  maxHeight,
  onComplete,
  maxWidth,
  ruleOfThirds,
  renderSelectionAddon,
  cropperClassName,
  hasVerticalLabel = false,
  ...props
}: CustomUploaderProps) => {
  const t = useTranslations();
  const { message } = useAlert();
  const [imageCropperInfo, setImageCropperInfo] = useState<imageCropperType>({
    isOpen: false,
    data: { src: "" },
  });
  const [isDownloadLinkLoading, setIsDownloadLinkLoading] = useState(false);
  const [deleteConfirmModal, setDeleteConfirmModal] = useState<DeleteConfirmModalProps>({
    isOpen: false,
    fileInfo: {},
  });

  //! وقتی روی ایکون حذف کلیک می شود
  const onDeleteButtonClickHandler = (data: UploadFile<FileType>) => {
    setDeleteConfirmModal?.({
      isOpen: true,
      fileInfo: data,
    });
  };

  //!  دکمه تایید  حذف
  const onConfirmDelete = (
    file: Partial<{
      uid: string;
      name: string;
      status: any;
      url: string;
      extension: string;
      relativeUrl: string;
    }>
  ) => {
    imageSetter?.(-1);

    const index = fileList.indexOf(file as any);
    const newFileList = fileList.slice();
    newFileList.splice(index, 1);
    setFileList(newFileList);

    //! DELETE FROM FORM AS WELL
    form?.setFieldValue(name, undefined);

    setDeleteConfirmModal?.({
      isOpen: false,
      fileInfo: {},
    });
  };

  //! onRemove
  const onRemove = (file: UploadFile<any>) => {
    const index = fileList.indexOf(file);
    const newFileList = fileList.slice();
    newFileList.splice(index, 1);
    setFileList(newFileList);
  };

  //! beforeUpload
  const beforeUpload = (
    file: RcFile
    /* FileList: RcFile[]*/
  ) => {
    const isValidFormat = validFileFormat.some((item) => item === file?.type);

    // developer should enter the uploadLimitConfig.size to this feature gets implemented
    const isSizeValid =
      UploadSizeLimitConfig?.isActive &&
      file?.size &&
      UploadSizeLimitConfig?.size &&
      file?.size / 1024 / 1024 < (UploadSizeLimitConfig?.size ?? 1);

    if (!isValidFormat) {
      message.error(t(FILE_TYPE_NOT_SUPPORTED));
      return false;
    }
    if (isSizeValid === false) {
      message.error(t(SIZE_EXCEED_ERROR));
      return false;
    }
    // setFileList([...fileList, file]);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageCropperInfo({
        isOpen: true,
        data: { src: e?.target?.result as string | undefined },
      });
    };
    reader.readAsDataURL(file);

    // if return true it will upload file automatically
    return false;
  };

  //! itemRender
  const itemRender: ItemRender<any> = (_: any, file: UploadFile<FileType>) => {
    return (
      <div className="item-render-main">
        <Button
          // onClick={() => file?.relativeUrl && onImageClickHandler(file)}
          loading={isDownloadLinkLoading}
          className="download-btn-container object-cover"
          style={{ height: "125px" }}
          // disabled={!file?.relativeUrl}
        >
          {/* //! rendered the delete btn or not */}
          {!isReadOnly /*&& file?.relativeUrl*/ && (
            <span
              className="delete-file-container"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteButtonClickHandler(file);
              }}
            >
              <CustomTooltip title={t("click-on-icon-to-remove")}>
                <DeleteOutlined className="file-delete-icon" />
              </CustomTooltip>
            </span>
          )}

          {/* //! image itself */}
          <span>
            <ImagePreview
              data={file as FileType & RawUploadFileType}
              setIsDownloadLinkLoading={setIsDownloadLinkLoading}
              isAbsolute={file?.name?.startsWith("http")}
              isBase64={file?.url?.includes(";base64")}
              uploaderText={t("uploaderText")}
              onDelete={() => onDeleteButtonClickHandler(file)}
            />
          </span>
        </Button>
      </div>
    );
  };

  // old CROP CONFIRM
  // const onCropConfirm = async (croppedImageUrl?: string) => {
  //   if (croppedImageUrl) {
  //     const fileType = getFileType(croppedImageUrl) ?? "";
  //     const extension = fileType.split("/")[1] ?? "";
  //     const uid = Date.now().toString();
  //     console.log({ croppedImageUrl });

  //     // Convert base64 URL to a Blob
  //     const base64Response = await fetch(croppedImageUrl);
  //     const blob = await base64Response.blob();

  //     // Create a real File instance from the Blob
  //     const croppedFile: File = new File([blob], `cropped-${uid}.${extension}`, {
  //       type: fileType,
  //     });

  //     const uploadFile: UploadFile = {
  //       uid: uid,
  //       name: croppedFile.name,
  //       status: "done",
  //       url: croppedImageUrl,
  //       type: croppedFile.type,
  //       size: croppedFile.size,
  //       originFileObj: {
  //         ...croppedFile,
  //         lastModifiedDate: new Date(),
  //         uid: uid,
  //       },
  //     };

  //     onChange?.({
  //       file: croppedFile as any,
  //       fileList: [...fileList, uploadFile], // uploadFile should get switched with cropped file if it has issues in Bpms
  //     });

  //     setFileList((prevFileList) => [...prevFileList, uploadFile]);

  //     if (imageSetter) {
  //       imageSetter(croppedImageUrl);
  //     }
  //   }
  // };

  const onCropConfirm = (croppedImageUrl?: string) => {
    if (croppedImageUrl) {
      const fileType = getFileType(croppedImageUrl) ?? "image/jpeg"; // Default to JPEG if no type is detected
      const extension = fileType.split("/")[1] ?? "jpeg";
      const uid = Date.now().toString();

      // Remove base64 metadata prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = croppedImageUrl.split(",")[1];

      // Convert base64 string to binary data
      const byteString = atob(base64Data);
      const byteNumbers = new Array(byteString.length);
      for (let i = 0; i < byteString.length; i++) {
        byteNumbers[i] = byteString.charCodeAt(i);
      }

      // Create Uint8Array and File instance
      const byteArray = new Uint8Array(byteNumbers);
      const croppedFile: File = new File([byteArray], `cropped-${uid}.${extension}`, {
        type: fileType,
      });

      const uploadFile: UploadFile = {
        uid: uid,
        name: croppedFile.name,
        status: "done",
        url: croppedImageUrl,
        type: croppedFile.type,
        size: croppedFile.size,
        originFileObj: {
          ...croppedFile,
          lastModifiedDate: new Date(),
          uid: uid,
        },
      };

      onChange?.({
        file: croppedFile as any,
        fileList: [...fileList, uploadFile],
      });

      setFileList((prevFileList) => [...prevFileList, uploadFile]);

      if (imageSetter) {
        imageSetter(croppedImageUrl as any);
      }
    }
  };

  return (
    <>
      {/* CROPPER MODAL */}
      <ImageCropperModal
        imageCropperInfo={imageCropperInfo}
        setImageCropperInfo={setImageCropperInfo}
        onCropConfirm={onCropConfirm}
        aspectRatio={aspectRatio}
        circularCrop={circularCrop}
        disabled={isCropperDisabled}
        keepSelection={keepSelection}
        locked={locked}
        maxHeight={maxHeight}
        onComplete={onComplete}
        maxWidth={maxWidth}
        ruleOfThirds={ruleOfThirds}
        renderSelectionAddon={renderSelectionAddon}
        className={cropperClassName}
      />
      {/* DELETE MODAL */}
      {deleteConfirmModal?.isOpen && (
        <ConfirmationModalWithContent
          content={
            <div className="delete-image-modal-text">{t(ARE_YOU_SURE_TO_DELETE)}</div>
          }
          isModalOpen={deleteConfirmModal?.isOpen}
          isDangerous={true}
          closeModalHandler={() =>
            setDeleteConfirmModal?.({ isOpen: false, fileInfo: {} })
          }
          backBtnText={t("no")}
          confirmBtnText={t("confirm")}
          onConfirmClickHandler={() => onConfirmDelete(deleteConfirmModal?.fileInfo)}
          showIcon={false}
        />
      )}

      <Div
        loading={isDataLoading}
        className={`main-uploader-container ${classNameOuterDiv}`}
        customHeight="100px"
      >
        <Form.Item
          label={label}
          htmlFor={undefined}
          name={name}
          className={`${hasVerticalLabel && "vertical-label"} ${className ? className : ""}`}
          rules={rules}
          colon={colon}
          dependencies={dependencies}
          valuePropName={valuePropName}
          validateStatus={validateStatus}
          validateFirst={validateFirst}
          validateDebounce={validateDebounce}
          trigger={trigger}
          validateTrigger={validateTrigger}
          tooltip={tooltip}
          // required={required}
          preserve={preserve}
          noStyle={noStyle}
          normalize={normalize}
          messageVariables={messageVariables}
          labelCol={labelCol}
          labelAlign={labelAlign}
          initialValue={initialValue}
          hidden={hidden}
          help={help}
          hasFeedback={hasFeedback}
          getValueProps={getValueProps}
          extra={extra}
          getValueFromEvent={getValueFromEvent}
        >
          <Upload
            className="upload-container"
            listType="picture"
            multiple={multiple}
            fileList={fileList}
            itemRender={itemRender}
            beforeUpload={beforeUpload}
            onRemove={onRemove}
            onChange={(e) => {
              beforeUpload?.(e?.file as RcFile);
            }}
            // disabled={!fileList?.length}
            // maxCount={maxCount}
            {...props}
          >
            {!isReadOnly && !isDisabled && (
              <CustomTooltip title={t(UploadSizeLimitConfig?.text)}>
                <Button
                  icon={hasUploaderIcon ? <UploadOutlined /> : null}
                  className="custom-upload-btn"
                  disabled={
                    UploadSizeLimitConfig?.isActive
                      ? fileList.reduce(
                          (acc, item) => (item?.size ? acc + item.size : 0),
                          0
                        ) >
                        (UploadSizeLimitConfig?.size ?? 2) *
                          (UploadSizeLimitConfig?.sizeUnit === "MB" ? 1000000 : 1000)
                      : false
                  }
                  loading={isUploadFileLoading}
                >
                  <span className="uploader-btn-text">{uploaderText}</span>
                  {/* <span className="upload-traffic-limitation">
                    {UploadSizeLimitConfig?.text}
                  </span> */}
                </Button>
              </CustomTooltip>
            )}
            <div className="no-file-text">
              {hasNullText && !fileList?.length ? (
                <CustomTooltip title={uploaderText}>
                  <Image
                    src="/images/coursePlaceHolder.webp"
                    alt="default-img"
                    width={90}
                    height={90}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  />
                </CustomTooltip>
              ) : null}
            </div>
          </Upload>
        </Form.Item>
      </Div>
    </>
  );
};

export default CustomUploader;
