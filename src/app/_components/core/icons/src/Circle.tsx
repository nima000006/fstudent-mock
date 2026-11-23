import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M16 4.00195C22.6275 4.00195 28 9.37445 28 16.002C28 22.6281 22.6275 28.0006 16 28.0006C9.37251 28.0006 4 22.6281 4 16.002C4 9.37445 9.37251 4.00195 16 4.00195Z"/>
    </BaseIcon>
  );
}