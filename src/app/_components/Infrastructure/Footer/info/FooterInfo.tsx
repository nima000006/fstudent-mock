import React from "react";

import {
  IconEmail,
  IconLocation,
  IconPhoneCalling,
} from "@/app/_components/core/icons/icons";

const FooterInfo = () => {
  return (
    <section className="grid md:grid-cols-3 gap-8 w-full items-baseline">
      <article className="flex gap-2 items-center md:justify-center justify-start w-full">
        <span className="bg-bg-3 flex items-center md:justify-center justify-start rounded-full text-base p-3">
          <IconLocation
            viewBox="0 0 46 46"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </span>
        <div className="flex gap-2 text-start">
          Tehran Province, Tehran County, Tehran City, Shahid Sattari Highway, University
          Square, Hasarak Boulevard
        </div>
      </article>
      <article className="flex gap-2 items-center md:justify-center justify-start w-full">
        <span className="bg-bg-3 flex items-center md:justify-center justify-start rounded-full text-base p-3">
          <IconPhoneCalling
            viewBox="0 0 46 46"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </span>
        <div className="flex flex-col gap-2 text-start">
          <span>021-47352406</span>
          <span>021-47352409</span>
          <span>021-47353011</span>
        </div>
      </article>
      <article className="flex gap-2 items-center md:justify-center justify-start w-full">
        <span className="bg-bg-3 flex items-center md:justify-center justify-start rounded-full text-base p-3">
          <IconEmail
            viewBox="0 0 46 46"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </span>
        <div className="flex gap-2">
          <span>info@iau.ac.ir.university</span>
        </div>
      </article>
    </section>
  );
};

export default FooterInfo;
