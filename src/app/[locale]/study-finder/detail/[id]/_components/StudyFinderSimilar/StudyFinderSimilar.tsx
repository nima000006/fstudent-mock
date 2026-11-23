import { PaginationIcon } from "@/app/_components/core/paginationIcon";
import { Pagination } from "antd";
import { useTranslations } from "next-intl";
import React from "react";
// import StudyFinderCard from "@/app/[locale]/study-finder/_components/_shared/_components/StudyFinderCard/StudyFinderCard";

const StudyFinderSimilar = () => {
  const t = useTranslations();

  return (
    <section className="flex flex-col gap-3 2xl:gap-4">
      {/* title */}
      <h3 className="text-lg md:text-xl 2xl:text-2xl text-text-50">
        {t("similar_fields_of_study_available")}
      </h3>

      {/* list */}
      <div className="flex flex-col gap-4 md:gap-5 2xl:gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4 md:gap-5 2xl:gap-6">
          {/* //todo[Atefeh]:uncomment when api got ready */}
          {/* <StudyFinderCard />
          <StudyFinderCard />
          <StudyFinderCard />
          <StudyFinderCard />
          <StudyFinderCard /> */}
        </div>
        <Pagination
          align="center"
          defaultCurrent={1}
          total={50}
          nextIcon={<PaginationIcon position="right" />}
          prevIcon={<PaginationIcon position="left" />}
        />
      </div>
    </section>
  );
};

export default StudyFinderSimilar;
