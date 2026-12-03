import { isMockEnabled } from "@/lib/mock/mockRequest";
import { setMockStatus } from "@/lib/mock/admissionsDemo";
import { updateRequest } from "@/core/http-service/http-service";
import { useMutation } from "@tanstack/react-query";
import {
  SendPreRegistrationRequest,
  UsePreRegistrationOptions,
} from "./SaorgConfirmation.types";

// SEND
const sendPreRegistration = (
  model: SendPreRegistrationRequest,
  id: string | null
): Promise<number> =>
  isMockEnabled() ? setMockStatus(Number(id), 3) : updateRequest<SendPreRegistrationRequest, number>(
    `/fstudent-backend/api/v1/fStudent/updateRequest/secondary/${id}`,
    model
  );

export const useSendPreRegistration = ({
  onSuccess,
  onError,
}: UsePreRegistrationOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: { id: string | null; data: SendPreRegistrationRequest }) =>
      sendPreRegistration(model.data, model.id),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
