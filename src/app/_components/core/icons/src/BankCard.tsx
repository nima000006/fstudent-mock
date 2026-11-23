import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M31.2323 8.32227H12.7703C8.30416 8.32227 5.50391 11.4846 5.50391 15.9596V28.0364C5.50391 32.5132 8.28989 35.6737 12.7703 35.6737H31.2304C35.7127 35.6737 38.5005 32.5132 38.5005 28.0364V15.9596C38.5005 11.4846 35.7127 8.32227 31.2323 8.32227Z"/><path d="M5.5 18.0293H38.4965"/><path d="M12.6484 27.8125H15.2668"/><path d="M19.7695 27.8125H22.3879"/>
    </BaseIcon>
  );
}