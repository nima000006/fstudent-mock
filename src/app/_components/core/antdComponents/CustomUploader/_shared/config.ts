import { getSession } from "next-auth/react";

export const FILE_TYPE_NOT_SUPPORTED = "file_type_not_supported";
export const ARE_YOU_SURE_TO_DELETE = "are_you_sure_to_delete";
export const SIZE_EXCEED_ERROR = "error_size_exceed";

export const DOWNLOAD_LINK_ERROR = "download_error";
export const DOWNLOAD_LINK_SUCCESS = "download_success";

export const uploadFileType = {
  degree: "0",
  transcript: "1",
  passport: "2",
  residentCertificate: "3",
  languageCertificate: "4",
  photo: "5",
  cv: "6",
  sop: "7",
  preUniversityCertificate: "8",
};

// getFileType based on base64 string
export function getFileType(base64String: string) {
  const mimeType = base64String.match(/^data:(.+);base64,/);
  if (mimeType) {
    return mimeType[1];
  }
  return null;
}
export const attachmentDownloader = async ({
  url,
  name,
  hasToken,
}: {
  url: string;
  name: string;
  hasToken: boolean;
}) => {
  const session = await getSession();
  try {
    // myHeaders.append("Accept-Language", "en-US,en;q=0.9");
    // myHeaders.append("Access-Control-Request-Headers", "*");
    // myHeaders.append("Access-Control-Allow-Origin", "*");
    // myHeaders.append("Access-Control-Allow-Origin", "*");
    const myHeaders = new Headers();
    if (hasToken && session) {
      myHeaders.append("Authorization", `Bearer ${session.accessToken}`);
    }

    const response = await fetch(url, {
      method: "GET",
      headers: myHeaders,
    });
    if (response.status === 200) {
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      // Create an anchor element
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = name;

      // Append the anchor to the body
      document.body.appendChild(link);

      // Trigger a click event on the anchor to start the download
      link.click();

      // Remove the anchor from the body
      document.body.removeChild(link);

      // Revoke the Blob URL to free up resources
      URL.revokeObjectURL(blobUrl);

      return blobUrl; // Return the URL if needed
    } else {
      // in this case response was something other than 200 and we assume its a error
      return null;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error downloading the file:", error);
    throw error;
  }
};

//! checks for file image type validity
export const isImageFormatValid = ({
  allowedTypes = ["image/png", "image/jpeg", "image/jpg", "application/pdf"],
  fileFormat,
}: {
  allowedTypes?: string[];
  fileFormat: string;
}) => {
  return allowedTypes.some((item) => item === fileFormat);
};

//! checks for imag size validity
export const isImageSizeValid = ({
  sizeLimit = 20,
  fileSize,
}: {
  sizeLimit?: number;
  fileSize: number;
}) => {
  return fileSize / 1024 / 1024 < sizeLimit;
};
