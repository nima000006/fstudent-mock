import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M22.7154 6.05273H9.28855C6.04045 6.05273 4.00391 8.3526 4.00391 11.6072V20.3903C4.00391 23.6461 6.03008 25.9447 9.28855 25.9447H22.7141C25.974 25.9447 28.0014 23.6461 28.0014 20.3903V11.6072C28.0014 8.3526 25.974 6.05273 22.7154 6.05273Z"/><path d="M4 13.1113H27.9975"/><path d="M9.19922 20.2266H11.1035"/><path d="M14.3789 20.2266H16.2832"/>
    </BaseIcon>
  );
}