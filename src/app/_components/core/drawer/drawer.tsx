"use client";
import { FC } from "react";
import { DrawerPosition, DrawerProps, DrawerSize } from "./drawer.types";
import classNames from "classnames";
import { useLocale } from "next-intl";
import { getTextPosition } from "@/utils/global/globalUtil";

const widthSizeClasses: Record<DrawerSize, string> = {
  small: "w-1/4",
  normal: "w-1/2",
  large: "w-3/4",
  full: "w-full",
};
const heightSizeClasses: Record<DrawerSize, string> = {
  small: "h-1/4 w-full",
  normal: "h-1/2 w-full",
  large: "h-3/4 w-full",
  full: "h-full w-full",
};

const positionClasses: Record<DrawerPosition, string> = {
  left: "left-0",
  right: "right-0",
  bottom: "bottom-0",
  top: "top-0",
};

export const Drawer: FC<DrawerProps> = ({
  isOpen,
  setIsOpen,
  size = "normal",
  className,
  position,
  children,
  hasCloseButton = true,
  hasSpecialHeader = false,
  header,
  contentClassName,
}) => {
  //   const [isOpen, setIsOpen] = useState(true);
  const locale = useLocale();
  const defaultPosition = getTextPosition(locale);
  const selectedPosition = position ? position : defaultPosition;

  const drawerClasses = classNames(
    "fixed bg-[#d2d2d2] dark:bg-base-25 shadow-lg transition-transform z-20 flex flex-col",
    className,
    {
      [`${widthSizeClasses[size]}`]:
        (selectedPosition === "left" || selectedPosition === "right") && size,
    },
    {
      [`${heightSizeClasses[size]}`]:
        size && (selectedPosition === "bottom" || selectedPosition === "top"),
    },
    { [`${positionClasses[selectedPosition]}`]: selectedPosition },
    { "rounded-b-3xl": selectedPosition === "top" && isOpen },
    { "rounded-t-3xl": selectedPosition === "bottom" && isOpen },
    { "-translate-x-full h-full top-0": selectedPosition === "left" },
    { "translate-x-full right-0 h-full top-0": selectedPosition === "right" },
    { "translate-y-full h-1/3 left-0": selectedPosition === "bottom" },
    { "-translate-y-full h-1/3 right-0": selectedPosition === "top" },
    { "translate-x-0": selectedPosition === "left" && isOpen },
    { "translate-x-0": selectedPosition === "right" && isOpen },
    { "translate-y-[0.00002]": selectedPosition === "bottom" && isOpen },
    { "translate-y-0": selectedPosition === "top" && isOpen }
  );

  return (
    <>
      {/* Drawer */}
      <div className={drawerClasses}>
        {/* Drawer Close Button */}
        {hasCloseButton && !hasSpecialHeader && (
          <button
            className="p-2  text-base-25 dark:text-white w-full text-right text-xl"
            onClick={() => setIsOpen(false)}
          >
            &times;
          </button>
        )}

        {/* IN CASE OF SPECIAL HEADER RENDER BELOW */}
        {hasSpecialHeader && header}

        {/* Drawer Content */}
        <div className={`py-4 px-8 ${contentClassName}`}>{children}</div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[#fff] bg-opacity-30 dark:bg-[#000] dark:bg-opacity-50 z-10"
          onClick={() => {
            setIsOpen(false);
          }}
        ></div>
      )}
    </>
  );
};
