import React from "react";
import CustomButton from "../antdComponents/CustomButton/CustomButton";
import { useTranslations } from "next-intl";
import { IconMap } from "../icons/icons";

export const ViewOnMap = ({
  lat,
  lng,
  text = "view_on_map",
  btnClassNames,
}: {
  lat: string;
  lng: string;
  text?: string;
  btnClassNames?: string;
}) => {
  const t = useTranslations("");
  return (
    <a
      href={`https://maps.google.com/?q=${lat},${lng}`}
      target="_blank"
      referrerPolicy="no-referrer"
      className="w-full"
    >
      <CustomButton
        className={`w-full ${btnClassNames ? btnClassNames : ""} `}
        icon={
          <IconMap
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--text-400)"
            stroke="0"
          />
        }
        iconPosition="end"
      >
        {t(text)}
      </CustomButton>
    </a>
  );
};

export default ViewOnMap;
