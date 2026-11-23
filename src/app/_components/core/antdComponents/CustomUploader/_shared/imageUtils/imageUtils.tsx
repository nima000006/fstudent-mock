import CustomTooltip from "../../../CustomTooltip/CustomTooltip";
import { Button, Image, Space } from "antd";
import { IoDownloadOutline, IoSwapVerticalOutline } from "react-icons/io5";
import { FaArrowRotateLeft, FaRotateRight } from "react-icons/fa6";
import { MdZoomOut } from "react-icons/md";
import { useEffect, useState } from "react";
import useAlert from "@/hooks/useAlert/useAlert";
import { LimitText } from "@/utils/global/globalUtil";
import { Loading } from "@/app/_components/core/loading";
import {
  attachmentDownloader,
  DOWNLOAD_LINK_ERROR,
  DOWNLOAD_LINK_SUCCESS,
} from "../config";
import { useSession } from "next-auth/react";
import "./_imageUtil.css";
import { useTranslations } from "next-intl";
import { IconEye, IconTrash } from "@/app/_components/core/icons/icons";

export type RawUploadFileType = {
  uid: string;
  lastModified: number;
  lastModifiedDate: object;
  name: string;
  size: number;
  type: string;
  webkitRelativePath: string;
};
type FileType = {
  uid: string;
  name: string;
  status: string;
  url: string;
  extension: string;
  relativeUrl: string;
};

const ImagePreview = ({
  data,
  setIsDownloadLinkLoading,
  isAbsolute,
  uploaderText,
  isBase64,
  onDelete,
}: {
  data: FileType & RawUploadFileType;
  setIsDownloadLinkLoading: React.Dispatch<React.SetStateAction<boolean>>;
  isAbsolute?: boolean;
  isBase64?: boolean;
  uploaderText?: React.ReactNode;
  onDelete: () => void;
}) => {
  const { message } = useAlert();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations();
  const { data: session } = useSession();

  //! وقتی دکمه دانلود فایل زده می شود
  const onImageClickHandler = async (
    file: any,
    setIsDownloadLinkLoading: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    try {
      setIsDownloadLinkLoading(true);
      const downloadLink = await attachmentDownloader({
        hasToken: file?.name?.startsWith("http") ? false : true,
        name: file?.relativeUrl,
        url: file?.name?.startsWith("http")
          ? file?.name
          : file?.relativeUrl?.slice(-6)?.toLowerCase()?.includes(".png") ||
            file?.relativeUrl?.slice(-6)?.toLowerCase()?.includes(".jpg") ||
            file?.relativeUrl?.slice(-6)?.toLowerCase()?.includes(".jpeg") ||
            file?.relativeUrl?.slice(-6)?.toLowerCase()?.includes(".pdf"),
      });

      if (downloadLink?.length) {
        message.success(t(DOWNLOAD_LINK_SUCCESS));
      } else {
        message.error(t(DOWNLOAD_LINK_ERROR));
      }
    } catch (_) {
      message.error(t(DOWNLOAD_LINK_ERROR));
    } finally {
      setIsDownloadLinkLoading(false);
    }
  };

  useEffect(() => {
    const fetchImage = async () => {
      setIsLoading(true);
      const myHeaders = new Headers();
      if (session) {
        myHeaders.append("Authorization", `Bearer ${session.accessToken}`);
      }

      try {
        const response = await fetch(data?.name, {
          method: "GET",
          headers: isAbsolute ? undefined : myHeaders,
        });

        if (response.status === 200) {
          const blob = await response.blob();
          const blobUrl = URL?.createObjectURL(blob);
          setImageUrl(blobUrl);
        } else {
          message.error(DOWNLOAD_LINK_ERROR);
        }
      } catch (_) {
        message.error(DOWNLOAD_LINK_ERROR);
      } finally {
        setIsLoading(false);
      }
    };

    if (data?.url && !isBase64) {
      fetchImage();
    }
  }, [data]);

  if (isBase64) {
    return (
      <Image
        src={data?.url || "/images/coursePlaceHolder.webp"}
        alt={data?.name || "upload"}
        width={90}
        height={90}
        className="image-uploaded-preview"
      />
    );
  }

  if (data?.uid?.startsWith("rc-upload")) {
    if (data?.type?.includes("pdf")) {
      return (
        <div
          onClick={() => {
            // OLD CODE :  data?.relativeUrl &&
            onImageClickHandler(data, setIsDownloadLinkLoading);
          }}
          // loading={isDownloadLinkLoading}
          className="pdf-uploaded-container"
          // disabled={!file?.relativeUrl}
        >
          <div className="pdf-holder ">
            <span>
              PDF
              {/* <FilePdfTwoTone style={{ fontSize: "1rem" }} /> */}
            </span>
            <span>{LimitText(data?.name, 4)}</span>
          </div>
        </div>
      );
    }

    return (
      <Image
        src={URL?.createObjectURL(new Blob([data as any], { type: "image/jpeg" }))}
        alt={data?.name}
        width={90}
        height={90}
        className="image-uploaded-preview"

        // imageRender={
        //   <div
        //     style={{
        //       background: "rgba(0, 0, 0, 0.2)",
        //       backdropFilter: "blur(2px)",
        //       borderRadius: "4px",
        //     }}
        //   >
        //     <div className="mask-container">
        //       <div className="mask-text">saman</div>
        //     </div>
        //   </div>
        // }
      />
    );
  }
  if (data?.extension === "pdf") {
    return (
      <div
        onClick={() =>
          data?.relativeUrl && onImageClickHandler(data, setIsDownloadLinkLoading)
        }
        // loading={isDownloadLinkLoading}
        className="download-btn-container"
        // disabled={!file?.relativeUrl}
      >
        <div className="pdf-holder ">
          <span>
            PDF
            {/* <FilePdfTwoTone style={{ fontSize: "1rem" }} /> */}
          </span>
          <span>{LimitText(data?.name, 4)}</span>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <Loading />;
  }

  return imageUrl ? (
    <Image
      src={imageUrl}
      alt={data?.name}
      width={90}
      height={90}
      style={{ borderRadius: "4px" }}
      preview={{
        toolbarRender: (
          _,
          {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            transform: { scale },
            actions: {
              onFlipY,
              onFlipX,
              onRotateLeft,
              onRotateRight,
              onZoomOut,
              onZoomIn,
            },
          }
        ) => (
          <Space size={25} className="toolbar-wrapper">
            <CustomTooltip title={t("download")}>
              <IoDownloadOutline
                onClick={() => onImageClickHandler(data, setIsDownloadLinkLoading)}
              />
            </CustomTooltip>
            <CustomTooltip title={t("rotate")}>
              <IoSwapVerticalOutline rotate={90} onClick={onFlipY} />
            </CustomTooltip>
            <CustomTooltip title={t("flip")}>
              <IoSwapVerticalOutline onClick={onFlipX} />
            </CustomTooltip>
            <CustomTooltip title={t("flip")}>
              <FaArrowRotateLeft onClick={onRotateLeft} />
            </CustomTooltip>
            <CustomTooltip title={t("rotate")}>
              <FaRotateRight onClick={onRotateRight} />
            </CustomTooltip>
            <CustomTooltip title={t("zoom-out")}>
              <MdZoomOut onClick={onZoomOut} />
            </CustomTooltip>
            <CustomTooltip title={t("zoom-in")}>
              <MdZoomOut onClick={onZoomIn} />
            </CustomTooltip>
          </Space>
        ),
        mask: (
          <div className="flex justify-center items-center gap-1">
            <Button color="default" variant="text">
              <IconEye
                width="16"
                height="16"
                viewBox="0 0 16 16"
                stroke="0"
                fill="var(--text-50)"
              />
            </Button>
            <Button
              variant="text"
              color="default"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
            >
              <IconTrash
                width="16"
                height="16"
                viewBox="0 0 16 16"
                stroke="0"
                fill="var(--text-50)"
              />
            </Button>
          </div>
        ),
      }}

      // imageRender={
      //   <div
      //     style={{
      //       background: "rgba(0, 0, 0, 0.2)",
      //       backdropFilter: "blur(2px)",
      //       borderRadius: "4px",
      //     }}
      //   >
      //     <div className="mask-container">
      //       <div className="mask-text">saman</div>
      //     </div>
      //   </div>
      // }
    />
  ) : (
    // <div className="corrupt-file-container">فایل وجود ندارد یا حذف شده است</div>
    // <Image src={selfDefaultAvatar} alt="عکس پیش فرض" width={90} height={90} />
    <CustomTooltip title={uploaderText}>
      <Image
        src="/images/coursePlaceHolder.webp"
        alt="default-image"
        width={90}
        height={90}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      />
    </CustomTooltip>
  );
};

export default ImagePreview;
