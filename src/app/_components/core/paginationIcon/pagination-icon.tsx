import { getTextPosition } from "@/utils/global/globalUtil";
import { useLocale } from "next-intl";
import React from "react";
import { PaginationIconProps } from "./pagination-icon.types";
import { IconLeft, IconRight } from "../icons/icons";
import "./pagination.style.css";

const RenderLeftArrow = () => {
  return <IconLeft width="10" height="18" viewBox="0 0 10 18" />;
};

const RenderRightArrow = () => {
  return <IconRight width="10" height="18" viewBox="0 0 10 18" />;
};

export const PaginationIcon = ({ position }: PaginationIconProps) => {
  const locale = useLocale();
  const direction = getTextPosition(locale);

  if (position === "left") {
    if (direction === "left") {
      // render left Icon
      return <RenderLeftArrow />;
    } else {
      return <RenderRightArrow />;
    }
  }
  if (position === "right") {
    if (direction === "left") {
      // render right Icon
      return <RenderRightArrow />;
    } else {
      return <RenderLeftArrow />;
    }
  }
  return <div>PaginationIcon</div>;
};
