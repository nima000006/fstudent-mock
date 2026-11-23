import { Alert, GetProps, GetRef } from "antd";
import { forwardRef } from "react";
import "./_customAlert.css";

type CustomAlertProps = {
  className?: string;
} & GetProps<typeof Alert>;

const CustomAlert = forwardRef<GetRef<typeof Alert>, CustomAlertProps>(
  ({ className, ...props }, ref) => {
    return (
      <Alert
        ref={ref}
        rootClassName="root-custom-alert"
        className={`custom-alert-container ${className}`}
        {...props}
      />
    );
  }
);
CustomAlert.displayName = "CustomAlert";
export default CustomAlert;
