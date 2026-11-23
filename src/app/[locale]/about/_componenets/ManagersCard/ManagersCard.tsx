import Image from "next/image";
import { safeImageSrc } from "@/lib/mock/mockAssets";
import { ManagersCardProps } from "./managerCard.types";

const ManagersCard = ({ data }: ManagersCardProps) => {
  return (
    <section className="flex flex-col gap-3">
      <Image
        unoptimized
        src={safeImageSrc(data?.img)}
        width={220}
        height={194}
        alt={data?.name || "picture"}
        className="object-cover w-full h-[240px] md:h-[320px] rounded-lg"
      />
      <div>
        <h3 className=" text-base md:text-lg 2xl:text-xl font-bold Text-50">
          {data?.name}
        </h3>
        <h3 className="dark:text-Text-200 text-sm">{data?.position}</h3>
        <h3>{data?.grade}</h3>
      </div>
    </section>
  );
};
export default ManagersCard;
