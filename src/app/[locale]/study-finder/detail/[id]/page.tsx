"use client";
import React from "react";
import StudyFinderInfo from "./_components/StudyFinderInfo/StudyFinderInfo";
// import StudyFinderSimilar from "./_components/StudyFinderSimilar/StudyFinderSimilar";
import { useParams } from "next/navigation";

const StudyFinderDetail = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <main className="flex flex-col gap-6 md:gap-10 2xl:gap-20 py-6 md:py-8 2xl:py-10 px-4 md:px-8 2xl:px-[124px]">
      <StudyFinderInfo id={id} />
      {/* //todo[Atefeh]: uncomment when api got ready */}
      {/* <StudyFinderSimilar /> */}
    </main>
  );
};

export default StudyFinderDetail;
