import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListMyRequests } from "@/resources/api/services/requests/useListMyRequests.api";
import { useCreateRoleChangeRequest } from "@/resources/api/services/requests/useCreateRoleChangeRequest.api";
import { useCreateEventAccessRequest } from "@/resources/api/services/requests/useCreateEventAccessRequest.api";
import { useCreateProjectEvaluationRequest } from "@/resources/api/services/requests/useCreateProjectEvaluationRequest.api";
import { useCreateAccountValidationRequest } from "@/resources/api/services/requests/useCreateAccountValidationRequest.api";
import type {
  CreateRoleChangeRequestPayload,
  RequestAccountValidationPayload,
  CreateEventAccessRequestPayload,
  CreateProjectEvaluationRequestPayload,
} from "@/shared/types/features/request/request.payload.types";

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

  const eventAccessMutation = useCreateEventAccessRequest({
    onSuccess: invalidateMyRequests,
  });

  const projectEvaluationMutation = useCreateProjectEvaluationRequest({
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

  const requestEventAccess = useCallback(
    (payload: CreateEventAccessRequestPayload) =>
      eventAccessMutation.mutateAsync(payload),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const requestProjectEvaluation = useCallback(
    (payload: CreateProjectEvaluationRequestPayload) =>
      projectEvaluationMutation.mutateAsync(payload),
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
    requestEventAccess,
    requestProjectEvaluation,

    isRequestingRoleChange: roleChangeMutation.isPending,
    isRequestingAccountValidation: accountValidationMutation.isPending,
    isRequestingEventAccess: eventAccessMutation.isPending,
    isRequestingProjectEvaluation: projectEvaluationMutation.isPending,

    roleChangeError: roleChangeMutation.error,
    accountValidationError: accountValidationMutation.error,
    eventAccessError: eventAccessMutation.error,
    projectEvaluationError: projectEvaluationMutation.error,

    listMyQuery,
    roleChangeMutation,
    accountValidationMutation,
    eventAccessMutation,
    projectEvaluationMutation,
  };
}
