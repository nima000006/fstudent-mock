import React from "react";
import { Modal, Slider } from "antd";
import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import RangePickerValueRenderer from "./_components/RangePickerValueRenderer/RangePickerValueRenderer";
import { CanApplyFilterModalProps } from "./canApplyFilterModal.types";

const CanApplyFilterModal = ({ open, onClose }: CanApplyFilterModalProps) => {
  const t = useTranslations();
  return (
    <Modal
      open={open}
      title={t("filter_results")}
      onCancel={onClose}
      footer={[
        <div className="grid grid-cols-5 gap-2" key="1">
          <CustomButton className="col-span-1" disabled>
            {t("reset_filters")}
          </CustomButton>
          <CustomButton className="col-span-4" disabled>
            {t("apply_filters")}
          </CustomButton>
        </div>,
      ]}
    >
      <div className="flex flex-col gap-4 md:gap-5 2xl:gap-6 py-2 md:py-3 2xl:py-4">
        <div className="flex flex-col gap-1">
          <h5 className="text-sm font-normal text-text-400">{t("cost_of_living")}</h5>
          <div className="grid grid-cols-8 gap-2 items-end w-full">
            <RangePickerValueRenderer value={0} title={t("min")} className="col-span-1" />
            <Slider range className="col-span-6 mb-3" />
            <RangePickerValueRenderer
              value={1000}
              title={t("max")}
              className="col-span-1"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <h5 className="text-sm font-normal text-text-400">{t("tuition_caps_fee")}</h5>
          <div className="grid grid-cols-8 gap-2 items-end w-full">
            <RangePickerValueRenderer value={0} title={t("min")} className="col-span-1" />
            <Slider range className="col-span-6 mb-3" />
            <RangePickerValueRenderer
              value={1000}
              title={t("max")}
              className="col-span-1"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default CanApplyFilterModal;
