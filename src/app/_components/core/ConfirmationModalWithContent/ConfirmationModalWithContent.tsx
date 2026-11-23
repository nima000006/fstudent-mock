import { Button, Modal } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { ConfirmationModalWithContentProps } from "./types/confirmation.types";
import "./_confirmationModalWithContent.css";

const ConfirmationModalWithContent = ({
  isModalOpen,
  onConfirmClickHandler,
  closeModalHandler,
  title,
  confirmBtnText,
  backBtnText = "return",
  isDangerous = false,
  isConfirmButtonDisable,
  content,
  customClass,
  width = 500,
  htmlType = "submit",
  isConfirmButtonLoading,
  centered = true,
  titleIcon,
  showIcon = true,
  hasNavigatorButton = true,
  iconType = "alert",
}: ConfirmationModalWithContentProps) => {
  if (!isModalOpen) return;
  return (
    <Modal
      title={
        showIcon ? (
          <div className="title-with-icon">
            {iconType === "alert" ? (
              <ExclamationCircleOutlined className="title-icon" />
            ) : (
              titleIcon
            )}
            <span>{title}</span>
          </div>
        ) : (
          title
        )
      }
      open={isModalOpen}
      onCancel={() => closeModalHandler()}
      footer={null}
      width={width}
      className={`confirmation-modal-with-content-container ${customClass}`}
      centered={centered}
    >
      <div className="modal-body-container">{content}</div>
      {hasNavigatorButton && (
        <div className="modal-btn-container">
          <Button
            type="primary"
            className="modal-btn"
            danger={isDangerous}
            onClick={() => onConfirmClickHandler?.()}
            loading={isConfirmButtonLoading}
            htmlType={htmlType}
            disabled={isConfirmButtonDisable}
          >
            {confirmBtnText}
          </Button>
          {backBtnText?.length > 0 ? (
            <Button className="modal-btn" onClick={() => closeModalHandler()}>
              {backBtnText}
            </Button>
          ) : null}
        </div>
      )}
    </Modal>
  );
};
export default ConfirmationModalWithContent;
