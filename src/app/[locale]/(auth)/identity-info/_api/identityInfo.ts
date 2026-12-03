import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { updateRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

// UPDATE STUDENT
type UseSignInOptions = {
  onSuccess?: (response: boolean) => void;
  onError?: (error: NetworkError) => void;
};

type UpdateStudentModel = {
  birthDate: string;
  firstName: string;
  gender: number;
  lastName: string;
  middleName: string;
  nationalityRegionId: string;
};

const updateStudentWithoutExternalToken = (model: UpdateStudentModel): Promise<boolean> =>
  isMockEnabled() ? resolveMock(true) : updateRequest<UpdateStudentModel, boolean>(
    // "/auth/api/v1/auth/registerUserWithEmailAndTelegram",
    "/fstudent-backend/api/v1/fStudent/updateFStudent",
    model
  );

export const useUpdateStudentWithoutExternalToken = ({
  onSuccess,
  onError,
}: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: UpdateStudentModel) => updateStudentWithoutExternalToken(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
