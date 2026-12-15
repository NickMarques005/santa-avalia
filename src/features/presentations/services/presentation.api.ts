import type { EvaluationTimer, EvaluationTimerAction } from "@/shared/types/evaluation/evaluationTimer.types";
import { useCallback } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PRESENTATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { CreateManyEventDisciplinesResult } from "@/features/disciplines/services/useCreateManyEventDisciplines.api";
import type { CreateEventDisciplineDto } from "@/features/disciplines/services/useCreateEventDiscipline.api";
import type { UpdateEventDisciplineDto } from "@/features/disciplines/services/useUpdateEventDiscipline.api";
import type {
  CompactPresentation,
  Presentation,
  PresentationPeriod,
  PresentationSettings,
  PresentationProject,
  PresentationProjectMember,
  PresentationStatus,
  PresentationEvaluationItem,
  PresentationResults,
  PresentationResultsSort,
  PresentationProjectProgress,
  PresentationOpenForm,
  PresentationMyEvaluationsFilter,
  PageMeta,
  PresentationFormUsage,
  PresentationFormSyncResult,
  PresentationFormLinkResult,
} from "@/features/presentations/types/presentation.types";
import { evaluationDetailKey } from "@/features/evaluations/services/evaluationQueryKeys";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import { fullApiServerUrl } from "@/shared/constants/url/server/ServerUrl";
import type { DynamicImage } from "@/shared/types/common/image/image.types";

// =================================
// QUERY KEYS
// =================================

export const PRESENTATIONS_KEY = ["presentations"] as const;
export const myPresentationsKey = (params: object) => [...PRESENTATIONS_KEY, "my", params] as const;
export const presentationKey = (id: string) => [...PRESENTATIONS_KEY, "detail", id] as const;
export const presentationProjectsKey = (id: string) => [...PRESENTATIONS_KEY, "projects", id] as const;
export const presentationEvaluationsKey = (id: string) => [...PRESENTATIONS_KEY, "evaluations", id] as const;
export const presentationResultsKey = (id: string) => [...PRESENTATIONS_KEY, "results", id] as const;

// =================================
// QUERIES
// =================================

export interface UseListMyPresentationsParams {
  search?: string;
  status?: PresentationStatus;
  page?: number;
  limit?: number;
}

// GET /presentations/me — onde sou criador ou participante (busca por nome e filtro de status no servidor).
export function useListMyPresentations({ search, status, page = 1, limit = 12 }: UseListMyPresentationsParams) {
  return useQuery<PaginatedResult<CompactPresentation>, Error>({
    queryKey: myPresentationsKey({ search: search ?? null, status: status ?? null, page, limit }),
    queryFn: () =>
      fetchPagination<CompactPresentation>({
        endpoint: PRESENTATION_ENDPOINTS.MY,
        query: { page, limit, search: search || undefined, status },
      }),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });
}

export function useGetPresentation(presentationId: string | undefined) {
  return useRequestQuery<Response<Presentation>>(
    [...presentationKey(presentationId ?? "")],
    { endpoint: PRESENTATION_ENDPOINTS.DETAIL(presentationId ?? "") },
    {
      enabled: !!presentationId,
      staleTime: 1000 * 30,
      retry: 1,
      // "Um projeto por vez" em andamento: a vez muda pela gestão — os participantes acompanham.
      refetchInterval: (query) => {
        const presentation = query.state.data?.data;
        return presentation?.status === "in_progress" && presentation.settings?.evaluation?.mode === "sequential" ? 1000 * 10 : false;
      },
    },
  );
}

type EvaluationListCache = Response<Array<PresentationEvaluationItem | PresentationProjectProgress>>;

/**
 * Grava o cronômetro de uma avaliação nos caches que o mostram (resposta da ação ou socket): as listas da aba Geral
 * (minhas avaliações e andamento por projeto) e o detalhe aberto na tela de avaliar.
 */
export function usePatchPresentationTimer() {
  const queryClient = useQueryClient();
  return useCallback(
    (presentationId: string, evaluationId: string, timer: EvaluationTimer | null) => {
      const patchItem = (item: PresentationEvaluationItem) => (item.id === evaluationId ? { ...item, timer } : item);
      queryClient.setQueriesData<EvaluationListCache>({ queryKey: presentationEvaluationsKey(presentationId) }, (cached) =>
        cached?.data
          ? {
              ...cached,
              data: cached.data.map((row) =>
                "evaluations" in row ? { ...row, evaluations: row.evaluations.map(patchItem) } : patchItem(row),
              ),
            }
          : cached,
      );
      queryClient.setQueryData<Response<EvaluationDetailBundle>>([...evaluationDetailKey(evaluationId)], (cached) =>
        cached?.data?.presentation
          ? { ...cached, data: { ...cached.data, presentation: { ...cached.data.presentation, timer } } }
          : cached,
      );
    },
    [queryClient],
  );
}

// Uma apresentação tem poucos projetos — busca todos de uma vez (sem paginação na UI).
export function useListPresentationProjects(presentationId: string | undefined) {
  return useQuery<PaginatedResult<PresentationProject>, Error>({
    queryKey: presentationProjectsKey(presentationId ?? ""),
    queryFn: async () => {
      return fetchPagination<PresentationProject>({
        endpoint: PRESENTATION_ENDPOINTS.PROJECTS(presentationId ?? ""),
        query: { page: 1, limit: 100 },
      });
    },
    enabled: !!presentationId,
    staleTime: 1000 * 30,
  });
}

/** Onde um formulário da biblioteca é usado em apresentações (só o dono recebe a lista). */
export function usePresentationFormUsage(formId: string | undefined, enabled = true) {
  return useRequestQuery<Response<PresentationFormUsage[]>>(
    [...PRESENTATIONS_KEY, "form-usage", formId ?? ""],
    { endpoint: PRESENTATION_ENDPOINTS.FORM_USAGE(formId ?? "") },
    { enabled: !!formId && enabled, staleTime: 1000 * 60, retry: false },
  );
}

/**
 * Sem `page`: o resultado completo. Com `page`: uma página dos projetos (`sort`: nome ou maior nota, só a gestão;
 * `graded`: só os com nota) + o resumo geral. Não existe posição.
 */
export function useGetPresentationResults(
  presentationId: string | undefined,
  {
    enabled = true,
    live = false,
    page,
    limit = 8,
    sort = "name",
    graded = false,
  }: { enabled?: boolean; live?: boolean; page?: number; limit?: number; sort?: PresentationResultsSort; graded?: boolean } = {},
) {
  return useRequestQuery<Response<PresentationResults, PageMeta>>(
    [...presentationResultsKey(presentationId ?? ""), page ?? "all", page ? limit : "all", page ? `${sort}:${graded}` : "all"],
    {
      endpoint: PRESENTATION_ENDPOINTS.RESULTS(presentationId ?? ""),
      queryParams: page ? { page, limit, sort, ...(graded ? { graded: true } : {}) } : undefined,
    },
    {
      enabled: !!presentationId && enabled,
      staleTime: 1000 * 10,
      refetchInterval: live ? 1000 * 30 : false,
      retry: false,
      placeholderData: keepPreviousData,
    },
  );
}

export type MyPresentationEvaluationsMeta = PageMeta & { counts: Record<PresentationMyEvaluationsFilter, number> };

/** As MINHAS avaliações, paginadas e filtradas no servidor (counts de cada filtro no meta). */
export function useListMyPresentationEvaluations(
  presentationId: string | undefined,
  { page, filter, limit = 8, live = false }: { page: number; filter: PresentationMyEvaluationsFilter; limit?: number; live?: boolean },
) {
  return useRequestQuery<Response<PresentationEvaluationItem[], MyPresentationEvaluationsMeta>>(
    [...presentationEvaluationsKey(presentationId ?? ""), "mine", filter, page],
    {
      endpoint: PRESENTATION_ENDPOINTS.EVALUATIONS(presentationId ?? ""),
      queryParams: { scope: "mine", filter, page, limit },
    },
    {
      enabled: !!presentationId,
      staleTime: 1000 * 10,
      refetchInterval: live ? 1000 * 20 : false,
      placeholderData: keepPreviousData,
    },
  );
}

/** Vínculos abertos (ninguém designado nem avaliando) para o participante pegar. */
export function useListOpenPresentationForms(
  presentationId: string | undefined,
  { page, limit = 8, enabled = true, live = false }: { page: number; limit?: number; enabled?: boolean; live?: boolean },
) {
  return useRequestQuery<Response<PresentationOpenForm[], PageMeta>>(
    [...presentationEvaluationsKey(presentationId ?? ""), "open", page],
    { endpoint: PRESENTATION_ENDPOINTS.EVALUATIONS_OPEN(presentationId ?? ""), queryParams: { page, limit } },
    {
      enabled: !!presentationId && enabled,
      staleTime: 1000 * 10,
      refetchInterval: live ? 1000 * 20 : false,
      placeholderData: keepPreviousData,
    },
  );
}

/** Gestão: define quem avalia um formulário no projeto (vazio = vínculo aberto). */
export function useSetPresentationFormEvaluators() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<{ projectId: string; formId: string; evaluatorIds: string[] }>,
    DefaultRequestError,
    { presentationId: string; projectId: string; formId: string; evaluatorIds: string[] }
  >({
    requestConfig: ({ presentationId, projectId, formId, evaluatorIds }) => ({
      endpoint: PRESENTATION_ENDPOINTS.PROJECT_FORM_EVALUATORS(presentationId, projectId, formId),
      method: "PUT",
      data: { evaluatorIds },
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

/** Participante pega um vínculo aberto; devolve a avaliação criada para abrir a tela de avaliar. */
export function useClaimPresentationForm() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<{ evaluationId: string | null; projectId: string; formId: string }>,
    DefaultRequestError,
    { presentationId: string; projectId: string; formId: string }
  >({
    requestConfig: ({ presentationId, projectId, formId }) => ({
      endpoint: PRESENTATION_ENDPOINTS.PROJECT_FORM_CLAIM(presentationId, projectId, formId),
      method: "POST",
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

/** Quem pegou desiste da vaga (antes de enviar): a avaliação some e o vínculo volta a ser aberto. */
export function useReleasePresentationClaim() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<{ projectId: string; formId: string }>,
    DefaultRequestError,
    { presentationId: string; evaluationId: string }
  >({
    requestConfig: ({ presentationId, evaluationId }) => ({
      endpoint: PRESENTATION_ENDPOINTS.EVALUATION_CLAIM(presentationId, evaluationId),
      method: "DELETE",
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

export type PresentationProgressSort = "order" | "least";
export type PresentationProgressMeta = PageMeta & { counts: { submitted: number; total: number } };

/** Gestão: andamento paginado por projeto (um projeto nunca se divide entre páginas). */
export function useListPresentationProjectProgress(
  presentationId: string | undefined,
  { page, sort, limit = 8, live = false }: { page: number; sort: PresentationProgressSort; limit?: number; live?: boolean },
) {
  return useRequestQuery<Response<PresentationProjectProgress[], PresentationProgressMeta>>(
    [...presentationEvaluationsKey(presentationId ?? ""), "progress", sort, page],
    {
      endpoint: PRESENTATION_ENDPOINTS.EVALUATIONS_PROGRESS(presentationId ?? ""),
      queryParams: { sort, page, limit },
    },
    {
      enabled: !!presentationId,
      staleTime: 1000 * 10,
      refetchInterval: live ? 1000 * 20 : false,
      placeholderData: keepPreviousData,
    },
  );
}

/** Baixa a planilha do resultado (cookie de sessão, como os uploads) e dispara o download no navegador. */
export async function downloadPresentationResultsXlsx(presentationId: string, fallbackName = "Resultado.xlsx") {
  const response = await fetch(`${fullApiServerUrl}/${PRESENTATION_ENDPOINTS.RESULTS_EXPORT(presentationId)}`, {
    credentials: "include",
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.message ?? "Não foi possível exportar o resultado.");
  }
  const disposition = response.headers.get("content-disposition") ?? "";
  const encoded = /filename\*=UTF-8''([^;]+)/i.exec(disposition)?.[1];
  const fileName = encoded ? decodeURIComponent(encoded) : fallbackName;
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

// =================================
// MUTATIONS
// =================================

export interface PresentationInfoPayload {
  name?: string;
  description?: string | null;
  image?: DynamicImage | null;
  period?: PresentationPeriod | null;
  /** Parcial: só as chaves enviadas mudam. */
  settings?: PresentationSettings;
}

export interface PresentationProjectPayload {
  name?: string;
  description?: string | null;
  image?: DynamicImage | null;
  groupMembers?: PresentationProjectMember[];
  disciplineIds?: string[];
}

/** Toda mudança numa apresentação invalida tudo dela + a lista (contagens/status no card). */
export function useInvalidatePresentation() {
  const queryClient = useQueryClient();
  return useCallback((presentationId?: string) => {
    void queryClient.invalidateQueries({ queryKey: [...PRESENTATIONS_KEY, "my"] });
    if (!presentationId) return;
    void queryClient.invalidateQueries({ queryKey: [...presentationKey(presentationId)] });
    void queryClient.invalidateQueries({ queryKey: [...presentationProjectsKey(presentationId)] });
    void queryClient.invalidateQueries({ queryKey: [...presentationEvaluationsKey(presentationId)] });
    void queryClient.invalidateQueries({ queryKey: [...presentationResultsKey(presentationId)] });
  }, [queryClient]);
}

export function useCreatePresentation() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<Response<Presentation>, DefaultRequestError, PresentationInfoPayload & { name: string }>({
    requestConfig: (data) => ({ endpoint: PRESENTATION_ENDPOINTS.CREATE, method: "POST", data }),
    retry: false,
    onSuccess: () => invalidate(),
  });
}

export function useUpdatePresentation() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<Response<Presentation>, DefaultRequestError, { presentationId: string; payload: PresentationInfoPayload }>({
    requestConfig: ({ presentationId, payload }) => ({
      endpoint: PRESENTATION_ENDPOINTS.DETAIL(presentationId),
      method: "PATCH",
      data: payload,
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

// ── Disciplinas próprias (mesmos DTOs do evento; o detalhe da apresentação traz a lista) ──
export function useCreatePresentationDisciplines() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<CreateManyEventDisciplinesResult>,
    DefaultRequestError,
    { presentationId: string; items: CreateEventDisciplineDto[] }
  >({
    requestConfig: ({ presentationId, items }) => ({
      endpoint: PRESENTATION_ENDPOINTS.DISCIPLINES_BATCH(presentationId),
      method: "POST",
      data: { items },
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

export function usePresentationDiscipline() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<unknown>,
    DefaultRequestError,
    { presentationId: string; disciplineId: string } & ({ action: "update"; payload: UpdateEventDisciplineDto } | { action: "delete" })
  >({
    requestConfig: (vars) => ({
      endpoint: PRESENTATION_ENDPOINTS.DISCIPLINE(vars.presentationId, vars.disciplineId),
      method: vars.action === "update" ? "PATCH" : "DELETE",
      ...(vars.action === "update" && { data: vars.payload }),
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

/** Vincula um form da biblioteca a vários projetos numa chamada só; sem projectIds = todos os projetos. */
export function useLinkPresentationForm() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<PresentationFormLinkResult>,
    DefaultRequestError,
    { presentationId: string; formId: string; projectIds?: string[] }
  >({
    requestConfig: ({ presentationId, formId, projectIds }) => ({
      endpoint: PRESENTATION_ENDPOINTS.FORMS_LINK(presentationId),
      method: "POST",
      data: projectIds ? { formId, projectIds } : { formId },
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

/** Troca as cópias desatualizadas pela versão atual da biblioteca (rascunho); sem formIds = todas. */
export function useSyncPresentationForms() {
  const invalidate = useInvalidatePresentation();
  const queryClient = useQueryClient();
  return useRequestMutation<
    Response<PresentationFormSyncResult>,
    DefaultRequestError,
    { presentationId: string; formIds?: string[] }
  >({
    requestConfig: ({ presentationId, formIds }) => ({
      endpoint: PRESENTATION_ENDPOINTS.FORMS_SYNC(presentationId),
      method: "POST",
      data: formIds ? { formIds } : {},
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => {
      invalidate(presentationId);
      // O aviso do builder (form-usage) também muda.
      void queryClient.invalidateQueries({ queryKey: [...PRESENTATIONS_KEY, "form-usage"] });
    },
  });
}

/** Define o conjunto de projetos de uma disciplina ([] desvincula todos). */
export function useSetPresentationDisciplineProjects() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<{ disciplineId: string; projectIds: string[] }>,
    DefaultRequestError,
    { presentationId: string; disciplineId: string; projectIds: string[] }
  >({
    requestConfig: ({ presentationId, disciplineId, projectIds }) => ({
      endpoint: PRESENTATION_ENDPOINTS.DISCIPLINE_PROJECTS(presentationId, disciplineId),
      method: "PUT",
      data: { projectIds },
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

export type PresentationLifecycleAction = "start" | "finish" | "cancel";

const LIFECYCLE_ENDPOINT: Record<PresentationLifecycleAction, (id: string) => string> = {
  start: PRESENTATION_ENDPOINTS.START,
  finish: PRESENTATION_ENDPOINTS.FINISH,
  cancel: PRESENTATION_ENDPOINTS.CANCEL,
};

export function usePresentationLifecycle() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<Response<Presentation>, DefaultRequestError, { presentationId: string; action: PresentationLifecycleAction }>({
    requestConfig: ({ presentationId, action }) => ({
      endpoint: LIFECYCLE_ENDPOINT[action](presentationId),
      method: "PATCH",
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

export type PresentationTimerAction = EvaluationTimerAction;

export function useControlPresentationTimer() {
  const patchTimer = usePatchPresentationTimer();
  return useRequestMutation<
    Response<{ evaluationId: string; projectId: string; timer: EvaluationTimer | null }>,
    DefaultRequestError,
    { presentationId: string; evaluationId: string; action: PresentationTimerAction }
  >({
    requestConfig: ({ presentationId, evaluationId, action }) => ({
      endpoint: PRESENTATION_ENDPOINTS.EVALUATION_TIMER(presentationId, evaluationId),
      method: "PATCH",
      data: { action },
    }),
    retry: false,
    onSuccess: (response, { presentationId, evaluationId }) =>
      patchTimer(presentationId, evaluationId, response.data?.timer ?? null),
  });
}

export type PresentationTurnAction = { action: "release"; projectId: string } | { action: "end" };

export function usePresentationTurn() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<Response<Presentation>, DefaultRequestError, { presentationId: string } & PresentationTurnAction>({
    requestConfig: ({ presentationId, ...data }) => ({ endpoint: PRESENTATION_ENDPOINTS.TURN(presentationId), method: "PATCH", data }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

export function useDeletePresentation() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<Response<null>, DefaultRequestError, { presentationId: string }>({
    requestConfig: ({ presentationId }) => ({ endpoint: PRESENTATION_ENDPOINTS.DETAIL(presentationId), method: "DELETE" }),
    retry: false,
    onSuccess: () => invalidate(),
  });
}

export function usePresentationParticipant() {
  const invalidate = useInvalidatePresentation();
  // Adição em lote (o backend ignora quem já participa); remoção é sempre de um.
  return useRequestMutation<
    Response<Presentation>,
    DefaultRequestError,
    { presentationId: string } & ({ action: "add"; userIds: string[] } | { action: "remove"; userId: string })
  >({
    requestConfig: (vars) =>
      vars.action === "add"
        ? { endpoint: PRESENTATION_ENDPOINTS.PARTICIPANTS(vars.presentationId), method: "POST", data: { userIds: vars.userIds } }
        : { endpoint: PRESENTATION_ENDPOINTS.PARTICIPANT(vars.presentationId, vars.userId), method: "DELETE" },
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

export function useSavePresentationProject() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<PresentationProject>,
    DefaultRequestError,
    { presentationId: string; projectId?: string; payload: PresentationProjectPayload }
  >({
    requestConfig: ({ presentationId, projectId, payload }) =>
      projectId
        ? { endpoint: PRESENTATION_ENDPOINTS.PROJECT(presentationId, projectId), method: "PATCH", data: payload }
        : { endpoint: PRESENTATION_ENDPOINTS.PROJECTS(presentationId), method: "POST", data: payload },
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

export function useDeletePresentationProject() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<Response<null>, DefaultRequestError, { presentationId: string; projectId: string }>({
    requestConfig: ({ presentationId, projectId }) => ({
      endpoint: PRESENTATION_ENDPOINTS.PROJECT(presentationId, projectId),
      method: "DELETE",
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}

/** Vincular copia o form da biblioteca para dentro da apresentação; desvincular apaga a cópia se ninguém mais usa. */
export function usePresentationProjectForm() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<
    Response<PresentationProject>,
    DefaultRequestError,
    { presentationId: string; projectId: string; formId: string; action: "link" | "unlink" }
  >({
    requestConfig: ({ presentationId, projectId, formId, action }) =>
      action === "link"
        ? { endpoint: PRESENTATION_ENDPOINTS.PROJECT_FORMS(presentationId, projectId), method: "POST", data: { formId } }
        : { endpoint: PRESENTATION_ENDPOINTS.PROJECT_FORM(presentationId, projectId, formId), method: "DELETE" },
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}
