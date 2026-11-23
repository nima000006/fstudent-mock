import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M32.5 17.5C32.5 9.21513 25.561 2.5 17 2.5C8.43897 2.5 1.5 9.21513 1.5 17.5C1.5 25.7848 8.43897 32.5 17 32.5C25.561 32.5 32.5 25.7848 32.5 17.5Z"/><path d="M20.4983 14.7322V14.6104C20.4983 13.4448 19.5216 12.5 18.3167 12.5H16.1351C14.6802 12.5 13.5 13.6401 13.5 15.0492C13.5 16.4568 14.6802 17.5985 16.1351 17.5985H17.9657C19.3644 17.5985 20.5 18.6954 20.5 20.0483C20.5 21.4031 19.3644 22.5 17.9657 22.5H15.6815C14.4766 22.5 13.5 21.5535 13.5 20.3878"/><path d="M17.5 24.5V22.8671M17.5 12.3515V10.5"/>
    </BaseIcon>
  );
}