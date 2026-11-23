import { Size } from "./size.type";
import { Variant } from "./variant.type";

export type ComponentBase = {
  isDisabled?: boolean;
  variant?: Variant;
  className?: string;
  size?: Size;
};
