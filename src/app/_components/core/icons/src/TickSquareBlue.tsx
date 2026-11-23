import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M18.3203 26.123C22.7595 28.9295 26.0764 33.9445 26.0764 33.9445H26.1429C26.1429 33.9445 33.1896 21.4753 46.2807 13.8066"/><path d="M25.4394 47.3555C36.2952 47.3555 45.0957 38.5551 45.0957 27.6993C45.0957 16.8434 36.2952 8.04297 25.4394 8.04297C14.5836 8.04297 5.7832 16.8434 5.7832 27.6993C5.7832 38.5551 14.5836 47.3555 25.4394 47.3555Z"/>
    </BaseIcon>
  );
}