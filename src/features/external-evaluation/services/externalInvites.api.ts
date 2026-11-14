import { useQueryClient } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EXTERNAL_INVITE_ENDPOINTS, type ExternalInviteScope } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

/** Gestão dos convites de avaliador externo (backend: externalInvite.service.ts). */

export type ExternalInviteStatus = "active" | "expired" | "revoked";

export interface ExternalInvite {
  id: string;
  name: string;
  email: string;
  status: ExternalInviteStatus;
  expiresAt: string | null;
  /** Sem seleção = todos os projetos (inclusive os vinculados depois). */
  allTargets: boolean;
  targets: { projectId: string; formId: string }[];
  accessCount: number;
  lastAccessAt: string | null;
  completedCount: number;
  createdAt: string | null;
  revokedAt: string | null;
}

export interface ExternalInviteTargetOptions {
  isFinished: boolean;
  projects: { projectId: string; projectName: string; forms: { formId: string; formTitle: string }[] }[];
}

export interface CreateExternalInviteInput {
  name: string;
  email: string;
  targets: { projectId: string; formId: string }[];
}

export interface CreateExternalInviteResult {
  invite: ExternalInvite;
  /** Único momento (além do e-mail) em que o link em claro existe — o servidor só guarda o hash. */
  link: string;
  warnings: { existingAccount: boolean; conflictedProjects: string[]; formsWithUpload: { id: string; name: string }[] };
}

export interface RegenerateExternalInviteResult {
  invite: ExternalInvite;
  link: string;
}

const scopeKey = (scope: ExternalInviteScope) => (scope.kind === "event" ? scope.eventId : scope.presentationId);
export const externalInvitesKey = (scope: ExternalInviteScope) => ["external-invites", scope.kind, scopeKey(scope)] as const;

export const useExternalInvites = (scope: ExternalInviteScope | null, enabled = true) =>
  useRequestQuery<Response<ExternalInvite[]>>(
    [...externalInvitesKey(scope ?? { kind: "event", eventId: "" })],
    { endpoint: scope ? EXTERNAL_INVITE_ENDPOINTS.LIST(scope) : "", method: "GET" },
    // 403 = sem permissão de gerenciar avaliações: a seção some (não é falha passageira).
    { enabled: enabled && !!scope && !!scopeKey(scope), retry: false },
  );

export const useExternalInviteTargets = (scope: ExternalInviteScope | null, enabled: boolean) =>
  useRequestQuery<Response<ExternalInviteTargetOptions>>(
    [...externalInvitesKey(scope ?? { kind: "event", eventId: "" }), "targets"],
    { endpoint: scope ? EXTERNAL_INVITE_ENDPOINTS.TARGETS(scope) : "", method: "GET" },
    { enabled: enabled && !!scope, retry: false, staleTime: 0 },
  );

const useInvalidateInvites = (scope: ExternalInviteScope) => {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: [...externalInvitesKey(scope)] });
};

export const useCreateExternalInvite = (scope: ExternalInviteScope) => {
  const invalidate = useInvalidateInvites(scope);
  return useRequestMutation<Response<CreateExternalInviteResult>, CreateExternalInviteInput>({
    requestConfig: (data) => ({ endpoint: EXTERNAL_INVITE_ENDPOINTS.LIST(scope), method: "POST", data }),
    onSuccess: () => void invalidate(),
  });
};

export const useRevokeExternalInvite = (scope: ExternalInviteScope) => {
  const invalidate = useInvalidateInvites(scope);
  return useRequestMutation<Response<ExternalInvite>, string>({
    requestConfig: (inviteId) => ({ endpoint: EXTERNAL_INVITE_ENDPOINTS.REVOKE(scope, inviteId), method: "PATCH" }),
    onSuccess: () => void invalidate(),
  });
};

export const useRegenerateExternalInvite = (scope: ExternalInviteScope) => {
  const invalidate = useInvalidateInvites(scope);
  return useRequestMutation<Response<RegenerateExternalInviteResult>, string>({
    requestConfig: (inviteId) => ({ endpoint: EXTERNAL_INVITE_ENDPOINTS.REGENERATE(scope, inviteId), method: "POST" }),
    onSuccess: () => void invalidate(),
  });
};
