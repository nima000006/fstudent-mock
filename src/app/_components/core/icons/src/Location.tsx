import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M27.7943 20.1208C27.7943 17.4733 25.6491 15.3281 23.0036 15.3281C20.3561 15.3281 18.2109 17.4733 18.2109 20.1208C18.2109 22.7663 20.3561 24.9115 23.0036 24.9115C25.6491 24.9115 27.7943 22.7663 27.7943 20.1208Z"/><path d="M22.9991 40.25C20.702 40.25 8.625 30.4719 8.625 20.2463C8.625 12.2411 15.0594 5.75 22.9991 5.75C30.9387 5.75 37.375 12.2411 37.375 20.2463C37.375 30.4719 25.2961 40.25 22.9991 40.25Z"/>
    </BaseIcon>
  );
}