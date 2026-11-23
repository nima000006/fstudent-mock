import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M15.8047 22.538C19.6346 24.9593 22.4962 29.2859 22.4962 29.2859H22.5536C22.5536 29.2859 28.6331 18.5282 39.9274 11.9121"/><path d="M21.9466 40.8562C31.3124 40.8562 38.9049 33.2636 38.9049 23.8978C38.9049 14.5319 31.3124 6.93945 21.9466 6.93945C12.5808 6.93945 4.98828 14.5319 4.98828 23.8978C4.98828 33.2636 12.5808 40.8562 21.9466 40.8562Z"/>
    </BaseIcon>
  );
}