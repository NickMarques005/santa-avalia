import { useQueryClient } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { AWARD_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { Award, AwardOwner, AwardPayload, AwardsList } from "@/features/awards/types/award.types";
import { liveEventKey } from "@/features/events/subfeatures/live/services/useGetLiveEvent.api";
import { presentationKey, presentationResultsKey } from "@/features/presentations/services/presentation.api";

export const AWARDS_KEY = ["awards"] as const;
export const awardsKey = (owner: AwardOwner) => [...AWARDS_KEY, owner.type, owner.id] as const;

export function useGetAwards(owner: AwardOwner, enabled = true) {
  return useRequestQuery<Response<AwardsList>, AwardsList | null>(
    [...awardsKey(owner)],
    { endpoint: AWARD_ENDPOINTS.LIST(owner.type, owner.id) },
    { enabled: enabled && !!owner.id, select: (response) => response.data ?? null },
  );
}

/** A premiação mexe no que o dono mostra (pós-evento/publicação; detalhe e resultados da apresentação). */
export function useInvalidateAwards() {
  const queryClient = useQueryClient();
  return (owner: AwardOwner) => {
    const related = owner.type === "event" ? [liveEventKey(owner.id)] : [presentationKey(owner.id), presentationResultsKey(owner.id)];
    return Promise.all(
      [awardsKey(owner), ...related].map((queryKey) => queryClient.invalidateQueries({ queryKey: [...queryKey] })),
    );
  };
}

// 409 AWARDS_LOCKED_PUBLISHED: com o resultado divulgado, retire a divulgação para editar.
export function useSaveAward(owner: AwardOwner) {
  const invalidate = useInvalidateAwards();
  return useRequestMutation<Response<Award>, DefaultRequestError, { awardId?: string; payload: AwardPayload }>({
    requestConfig: ({ awardId, payload }) => ({
      endpoint: awardId ? AWARD_ENDPOINTS.ITEM(owner.type, owner.id, awardId) : AWARD_ENDPOINTS.LIST(owner.type, owner.id),
      method: awardId ? "PATCH" : "POST",
      data: payload,
    }),
    retry: false,
    onSuccess: () => invalidate(owner),
  });
}

export function useDeleteAward(owner: AwardOwner) {
  const invalidate = useInvalidateAwards();
  return useRequestMutation<Response<null>, DefaultRequestError, { awardId: string }>({
    requestConfig: ({ awardId }) => ({ endpoint: AWARD_ENDPOINTS.ITEM(owner.type, owner.id, awardId), method: "DELETE" }),
    retry: false,
    onSuccess: () => invalidate(owner),
  });
}

export function useReorderAwards(owner: AwardOwner) {
  const invalidate = useInvalidateAwards();
  return useRequestMutation<Response<null>, DefaultRequestError, { ids: string[] }>({
    requestConfig: ({ ids }) => ({ endpoint: AWARD_ENDPOINTS.ORDER(owner.type, owner.id), method: "PATCH", data: { ids } }),
    retry: false,
    onSuccess: () => invalidate(owner),
  });
}

// Só apresentação. 409: PRESENTATION_NOT_FINISHED · AWARDS_ALREADY_PUBLISHED · NO_AWARDS_TO_PUBLISH · AWARDS_NOT_PUBLISHED.
export function usePresentationAwardsPublication(presentationId: string) {
  const invalidate = useInvalidateAwards();
  const owner: AwardOwner = { type: "presentation", id: presentationId };
  return useRequestMutation<Response<{ awardsPublishedAt: string | null }>, DefaultRequestError, { publish: boolean }>({
    requestConfig: ({ publish }) => ({
      endpoint: publish ? AWARD_ENDPOINTS.PUBLISH(presentationId) : AWARD_ENDPOINTS.UNPUBLISH(presentationId),
      method: "POST",
    }),
    retry: false,
    onSuccess: () => invalidate(owner),
  });
}
