import { API_URL, USE_MOCK } from "@/configs/global";
import { BRANCHES_LIST_ADVANCE_FILTER_RESULT_MOCK } from "@/app/[locale]/branches/helper/mock/branchesMockData";
import { getLocale } from "next-intl/server";

// todo[Atefeh]: delete in the future if not needed
export const sleep = (duration: number = 8000) => {
  return new Promise((resolve) => {
    setTimeout(resolve, duration);
  });
};

export const getTopBranches = async <T>() => {
  if (USE_MOCK) {
    return BRANCHES_LIST_ADVANCE_FILTER_RESULT_MOCK as T;
  }

  try {
    const locale = await getLocale();
    const res = await fetch(
      `${API_URL}/fstudent-backend/api/v1/branch/getBranchesAdvanceFilter`,
      {
        method: "POST",
        body: JSON.stringify({
          pageNumber: 0,
          pageSize: 4,
        }),
        headers: {
          "Content-Type": "application/json",
          "Accept-Language": locale,
        },
        next: { revalidate: 1000 * 60 * 60 * 24 },
      }
    );

    return (await res.json()) as T;
  } catch (error) {
    return error as T;
  }
};
