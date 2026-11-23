import { JSX } from "react";
import RequestAcceptedStatus from "../../../RequestStatus/RequestAcceptedStatus/RequestAcceptedStatus";
import RequestCompletionPending from "../../../RequestStatus/RequestCompletionPending/RequestCompletionPending";
import RequestPendingInterviewStatus from "../../../RequestStatus/RequestPendingInterviewStatus/RequestPendingInterviewStatus";
import RequestPendingPaymentStatus from "../../../RequestStatus/RequestPendingPaymentStatus/RequestPendingPaymentStatus";
import RequestPendingStatus from "../../../RequestStatus/RequestPendingStatus/RequestPendingStatus";
import RequestRejectedStatus from "../../../RequestStatus/RequestRejectedStatus/RequestRejectedStatus";
import RequestReturnedStatus from "../../../RequestStatus/RequestReturnedStatus/RequestReturnedStatus";

// definition strategy
export const requestStatusStrategies: Record<number, () => JSX.Element> = {
  0: RequestCompletionPending,
  4: RequestPendingStatus,
  3: RequestPendingPaymentStatus,
  2: RequestReturnedStatus,
  1: RequestRejectedStatus,
  6: RequestAcceptedStatus,
  5: RequestPendingInterviewStatus,
};

const RequestStatusProfile = ({ requestStatus }: { requestStatus: number }) => {
  const StatusComponent = requestStatusStrategies[requestStatus] || null;
  return StatusComponent ? <StatusComponent /> : null;
};

export default RequestStatusProfile;
