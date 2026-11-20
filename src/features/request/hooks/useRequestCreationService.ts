import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListMyRequests } from "@/features/request/services/useListMyRequests.api";
import { useCreateRoleChangeRequest } from "@/features/request/services/useCreateRoleChangeRequest.api";
import { useCreateAccountValidationRequest } from "@/features/request/services/useCreateAccountValidationRequest.api";
import type {
  CreateRoleChangeRequestPayload,
  RequestAccountValidationPayload,
} from "@/features/request/types/request.payload.types";

export function useRequestCreationService(enabled = true) {
  const qc = useQueryClient();

  const invalidateMyRequests = useCallback(
    () => qc.invalidateQueries({ queryKey: ["requests", "my"] }),
    [qc],
  );

  const listMyQuery = useListMyRequests(enabled);

  const roleChangeMutation = useCreateRoleChangeRequest({
    onSuccess: invalidateMyRequests,
  });

  const accountValidationMutation = useCreateAccountValidationRequest({
    onSuccess: invalidateMyRequests,
  });

  const requestRoleChange = useCallback(
    (payload: CreateRoleChangeRequestPayload) =>
      roleChangeMutation.mutateAsync(payload),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const requestAccountValidation = useCallback(
    (payload: RequestAccountValidationPayload) =>
      accountValidationMutation.mutateAsync(payload),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return {
    myRequests: listMyQuery.data?.data ?? [],

    isLoadingMyRequests: listMyQuery.isLoading,
    isFetchingMyRequests: listMyQuery.isFetching,
    refetchMyRequests: listMyQuery.refetch,

    requestRoleChange,
    requestAccountValidation,

    isRequestingRoleChange: roleChangeMutation.isPending,
    isRequestingAccountValidation: accountValidationMutation.isPending,

    roleChangeError: roleChangeMutation.error,
    accountValidationError: accountValidationMutation.error,

    listMyQuery,
    roleChangeMutation,
    accountValidationMutation,
  };
}
