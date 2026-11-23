"use client";
import { NotificationType } from "@/types/notification.interface";
import React, { ReactNode, useEffect, useState } from "react";
import { Progress } from "../progress/progress";
import { NotificationToastProps } from "./notification.types";
import { useNotificationStore } from "@/stores/notification.store";
import { IoClose, IoWarningSharp } from "react-icons/io5";
import { MdOutlineError } from "react-icons/md";

import { FaCircleInfo } from "react-icons/fa6";

const notificationTypes: Record<NotificationType, string> = {
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  error: "bg-error",
};

const notificationIcons: Record<NotificationType, ReactNode> = {
  success: <FaCircleInfo />,
  info: <IoWarningSharp />,
  warning: <IoWarningSharp />,
  error: <MdOutlineError />,
};

export const NotificationToast: React.FC<NotificationToastProps> = ({
  notification: { id, message, type, duration = 5000 },
}) => {
  const dismissNotification = useNotificationStore((state) => state.dismissNotification);
  const [progressValue, setProgressValue] = useState<number>(100);
  useEffect(() => {
    const interval = duration / 100;
    const intervalId = setInterval(() => {
      setProgressValue((oldValue) => Math.max(oldValue - 100 / (duration / interval), 0));
    }, interval);
    return () => clearInterval(intervalId);
  }, [duration]);
  return (
    <div className="notification">
      <div className={`notification-icon ${notificationTypes[type]}`}>
        {notificationIcons[type]}
      </div>
      <div className="text-sm font-semibold hover:cursor-default">{message}</div>
      <button
        className="mr-auto hover:text-white mt-2"
        onClick={() => dismissNotification(id)}
      >
        <IoClose />
      </button>
      <Progress
        className="!absolute bottom-1 left-2 right-2 !w-auto"
        size="tiny"
        variant={type}
        value={progressValue}
      />
    </div>
  );
};
