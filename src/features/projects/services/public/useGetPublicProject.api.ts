import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicProjectDetails } from "@/features/projects/types/project.public.types";
import { publicProjectKeys } from "./publicProject.keys";

export interface UseGetPublicProjectParams {
  slug: string | null | undefined;
  enabled?: boolean;
}

// GET public/projects/:slug — detalhe + `canonicalSlug` (≠ slug da URL ⇒ o provider faz `navigate(replace)`).
// 404 é genérico (inexistente/não publicado/evento escondido): use `getPublicErrorKind`. O cache guarda o
// envelope e o `select` entrega só o `data`.
export function useGetPublicProject({
  slug,
  enabled = true,
}: UseGetPublicProjectParams): UseQueryResult<PublicProjectDetails | undefined, Error> {
  const { viewer, ready } = usePublicQueryScope();

  return useRequestQuery<Response<PublicProjectDetails>, PublicProjectDetails | undefined>(
    [...publicProjectKeys.detail(slug ?? "", viewer)],
    { endpoint: slug ? PUBLIC_PROJECT_ENDPOINTS.GET_BY_SLUG(slug) : "" },
    {
      enabled: ready && !!slug && enabled,
      staleTime: 1000 * 60 * 5,
      retry: shouldRetryPublicRequest,
      // A API já cacheia 60 s e limita 120/min por IP — não refaz a chamada só por voltar à aba.
      refetchOnWindowFocus: false,
      select: (res) => res.data,
    },
  );
}

export default useGetPublicProject;
