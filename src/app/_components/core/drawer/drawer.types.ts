import { ReactNode } from "react";

export type DrawerPosition = "left" | "right" | "bottom" | "top";
export type DrawerAnimation = "slide" | "fade";

export interface DrawerProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  size?: DrawerSize;
  overlay?: boolean;
  closeButton?: boolean;
  closeOnOverlayClick?: boolean;
  position?: DrawerPosition;
  animation?: DrawerAnimation;
  className?: string;
  overlayClassName?: string;
  hasCloseButton?: boolean;
  children: ReactNode;
  hasSpecialHeader?: boolean;
  header?: ReactNode;
  contentClassName?: string;
}

export type DrawerSize = "small" | "normal" | "large" | "full";
