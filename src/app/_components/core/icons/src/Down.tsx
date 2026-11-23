import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M15.25 1.5L8.25 8.5L1.25 1.5"/>
    </BaseIcon>
  );
}