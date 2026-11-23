import { GetAllRequestResponse } from "../../../../_api/profileApi.type";

export type ShowAlertProfileProps = {
  data: GetAllRequestResponse;
  status: {
    completionPending: number;
    reject: number;
    returned: number;
    pendingPayment: number;
    pending: number;
    pendingInterview: number;
    accepted: number;
  };
};
