import { Divider, GetProps } from "antd";
import { CSSProperties, ReactNode } from "react";
import "./_customDivider.css";

type CustomDividerProps = {
  text?: ReactNode;
  extraContent?: ReactNode;
  orientation?: "left" | "right" | "center";
  className?: string;
  rootClassName?: string;
  extraContentClassName?: string;
  orientationMargin?: string | number | undefined;
  type?: "horizontal" | "vertical";
  style?: CSSProperties;
  plain?: boolean;
  dashed?: boolean;
} & GetProps<typeof Divider>;

const CustomDivider = ({
  text,
  orientation = "left",
  className,
  rootClassName,
  orientationMargin,
  type = "horizontal",
  style,
  plain = true,
  dashed = false,
  extraContent,
  extraContentClassName,
  ...props
}: CustomDividerProps) => {
  return (
    <div className="divider-container">
      <Divider
        orientation={orientation}
        className={`divider-main ${className}`}
        rootClassName={rootClassName}
        orientationMargin={orientationMargin}
        type={type}
        style={style}
        plain={plain}
        dashed={dashed}
        {...props}
      >
        {text}
      </Divider>
      <div className={`extra-content-container ${extraContentClassName}`}>
        {extraContent}
      </div>
    </div>
  );
};

export default CustomDivider;
