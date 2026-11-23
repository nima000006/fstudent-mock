import React from "react";
import classNames from "classnames";
import { AlertProps } from "./alert.types";
import { FaInfo } from "react-icons/fa";

export const Alert: React.FC<AlertProps> = ({
  variant,
  className,
  showIcon = true,
  children,
}: AlertProps) => {
  const classes = classNames("alert", { [`alert-${variant}`]: variant }, className);
  return (
    <div className={classes} data-testid="alert">
      {showIcon && <FaInfo width={18} />}
      {children}
    </div>
  );
};
