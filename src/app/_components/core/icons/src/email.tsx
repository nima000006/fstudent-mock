import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M40.25 28.9317C40.25 34.2317 36.7141 38.5396 31.4684 38.5266H14.5316C9.28579 38.5396 5.75 34.2317 5.75 28.9317V17.0844C5.75 11.79 9.28579 7.47656 14.5316 7.47656H31.4684C36.7141 7.47656 40.25 11.79 40.25 17.0844V28.9317Z"/><path d="M33.1785 17.5625L25.514 23.7949C24.0705 24.9418 22.0249 24.9418 20.5814 23.7949L12.8516 17.5625"/>
    </BaseIcon>
  );
}