import { App } from "antd";

const useAlert = () => {
  const { message, notification, modal } = App.useApp();
  return { message, notification, modal };
};

export default useAlert;
