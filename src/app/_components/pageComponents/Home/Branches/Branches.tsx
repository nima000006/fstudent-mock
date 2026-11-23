import React, { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { BranchCard } from "@/app/_components/core/branchCard";
import { Link } from "@/i18n/routing";
import { getTopBranches } from "./_api/homeBranches";
import { BranchesListAdvanceFilterResult } from "@/app/[locale]/branches/_api/branches.types";
import { Loading } from "@/app/_components/core/loading";

const Branches = async () => {
  const t = await getTranslations();

  const data = await getTopBranches<BranchesListAdvanceFilterResult>();
  if (data?.content) {
    return (
      <section className="mx-auto max-w-[80%] flex flex-col gap-6">
        <h3 className="font-bold text-text-50 text-2xl">{t("branch")}</h3>
        <Suspense
          fallback={<Loading size="large" className="flex items-center justify-center" />}
        >
          <aside className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4">
            {data?.content?.[0]?.map((branch) => {
              return <BranchCard data={branch} key={branch?.branchCode} />;
            })}
          </aside>
          <Link href="/branches" className="w-full">
            <CustomButton type="primary" className="w-full">
              {t("view_all_branches")}
            </CustomButton>
          </Link>
        </Suspense>
      </section>
    );
  }
};

export default Branches;
