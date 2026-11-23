import { useTranslations } from "next-intl";
import CustomDrawerHeader from "@/app/_components/core/antdComponents/CustomDrawer/CustomDrawerHeader/CustomDrawerHeader";
import { RequiredChangeDrawerContentProps } from "./requiredChangeDrawerContentTypes";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { useRouter } from "@/i18n/routing";

const RequiredChangeDrawerContent = ({
  close,
  requestId,
  requestStatus,
  data,
  activeEditBtn,
}: RequiredChangeDrawerContentProps) => {
  const t = useTranslations("");
  const router = useRouter();

  const editNowHandler = () => {
    if (requestStatus === 2) {
      return router.push({ pathname: "/apply", query: { id: requestId } });
    } else if (requestStatus === 10) {
      return router.push({ pathname: "/apply", query: { id: requestId, step: 2 } });
    } else {
      return router.push({ pathname: "/profile" });
    }
  };
  //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
  return (
    <section>
      <CustomDrawerHeader
        title={t("required_changes")}
        closeDrawerHandler={close}
        hasRightSide={true}
        hasLeftSide={false}
        rightSideContent={
          <div className="flex gap-2">
            <CustomButton onClick={close} className="rounded-lg border-neutral-500">
              {t("close")}
            </CustomButton>
            <CustomButton
              type="primary"
              onClick={editNowHandler}
              className="bg-primary-600 rounded-lg "
              htmlType="submit"
              disabled={activeEditBtn}
            >
              {t("edit_now")}
            </CustomButton>
          </div>
        }
      />
      <main className=" flex flex-col gap-6">
        { data?.map((item , index) => {
          return (
            <div key={item.id} className="flex flex-row gap-4">
              <h3 className="bg-info-50 dark:bg-surface-blue text-neutral-950 dark:text-text-50 rounded p-2 flex items-center">
                {index + 1}
              </h3>
              <div className=" flex flex-col gap-2">
                <h1 className="font-bold text-text-50">{item?.title}</h1>
                <h2 className=" dark:text-neutral-200 text-neutral-800">
                  {item?.description}
                </h2>
              </div>
            </div>
          );
        })}
      </main>
    </section>
  );
};
export default RequiredChangeDrawerContent;
