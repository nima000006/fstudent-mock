import { getTextPosition } from "@/utils/global/globalUtil";
import { useLocale } from "next-intl";
import React from "react";
import { IconArrowLeft, IconArrowRight } from "../icons/icons";

type IconType = {
  changeFill?: boolean;
};

const RenderLeftArrow = ({ changeFill }: IconType) => {
  return (
    <IconArrowLeft
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill={changeFill ? "var(--neutral-50)" : "var(--text-500)"}
      stroke="0"
    />
  );
};

const RenderRightArrow = ({ changeFill }: IconType) => {
  return (
    <IconArrowRight
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill={changeFill ? "var(--text-500)" : "var(--neutral-50)"}
      stroke="0"
    />
  );
};

export const LeftOrRightArrowIcon = ({ position }: { position: "left" | "right" }) => {
  const locale = useLocale();
  const direction = getTextPosition(locale);

  if (position === "left") {
    if (direction === "left") {
      // render left Icon
      return <RenderLeftArrow />;
    } else {
      return <RenderRightArrow changeFill={true} />;
    }
  }
  if (position === "right") {
    if (direction === "left") {
      // render right Icon
      return <RenderRightArrow />;
    } else {
      return <RenderLeftArrow changeFill={true} />;
    }
  }
  return <div>LeftOrRightIcon</div>;
};
