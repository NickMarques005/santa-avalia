import { useMemo } from "react";
import { LuBookOpen, LuClipboardCheck, LuFolderOpen } from "react-icons/lu";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ReportType } from "@/features/reports/types/report.types";
import type { ReportOriginSource } from "@/features/reports/types/reportOrigin.types";
import { REPORT_TYPE_ORIGIN, type ReportOriginKind } from "@/features/reports/constants/reportTypeVisuals";
import {
  getEvaluationOriginStatus,
  getProjectOriginStatus,
  type ReportOriginStatusInfo,
} from "@/features/reports/constants/reportOriginStatus";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import {
  useListReportEvaluationOrigins,
  type ReportEvaluationOrigin,
} from "@/features/reports/services/useListReportEvaluationOrigins.api";
import {
  useGetPresentation,
  useGetPresentationResults,
  useListPresentationProjects,
} from "@/features/presentations/services/presentation.api";

// Itens carregados por vez no dropdown. Passou disso, o passo 2 mostra uma busca que vai ao servidor (`search`).
const ORIGIN_OPTIONS_LIMIT = 100;

export interface UseReportOriginOptionsParams {
  origin: Pick<ReportOriginSource, "context" | "id">;
  type: ReportType;
  // RDN §5.1 — geração restrita do avaliador: a origem `evaluation` vem só das
  // próprias avaliações (`/evaluations/mine`), não da visão de gestão.
  restricted?: boolean;
  // Termo já com debounce.
  search?: string;
}

// Opção do dropdown + aviso (passo 2) quando a origem não tem avaliação concluída.
export interface ReportOriginOption extends SelectDropdownOption<string> {
  warning?: string;
}

export interface UseReportOriginOptionsResult {
  options: ReportOriginOption[];
  // Só a 1ª carga (a busca não trava o dropdown).
  isLoading: boolean;
  isError: boolean;
  // Mais itens do que os carregados (ou busca ativa): mostra o campo de busca.
  searchable: boolean;
}

// O que cada contexto devolve para um tipo de origem — o hook principal só escolhe qual usar.
interface OriginSourceResult {
  options: ReportOriginOption[];
  isLoading: boolean;
  isError: boolean;
  total?: number;
}

const NONE: OriginSourceResult = { options: [], isLoading: false, isError: false };

// "Avaliador: Ana · Formulário X" — só o que existir; no modo restrito o avaliador é sempre o próprio usuário.
const evaluationDescription = (evaluatorName: string | null | undefined, formTitle: string | null | undefined, restricted: boolean) =>
  [!restricted && evaluatorName ? `Avaliador: ${evaluatorName}` : null, formTitle].filter(Boolean).join(" · ") || undefined;

const statusFields = (info?: ReportOriginStatusInfo) => ({ badge: info?.badge, warning: info?.warning });

// Evento: listas paginadas no servidor, com busca server-side.
function useEventOriginSource(eventId: string, kind: ReportOriginKind | null, term: string | undefined, restricted: boolean): OriginSourceResult {
  const projectsQuery = useListEventProjects({ eventId, search: term, limit: ORIGIN_OPTIONS_LIMIT, enabled: kind === "project" });
  const disciplinesQuery = useListEventDisciplines({ eventId, search: term, limit: ORIGIN_OPTIONS_LIMIT, enabled: kind === "discipline" });
  const evaluationsQuery = useListReportEvaluationOrigins({ eventId, restricted, search: term, limit: ORIGIN_OPTIONS_LIMIT, enabled: kind === "evaluation" });

  return useMemo(() => {
    switch (kind) {
      case "project":
        return {
          options: (projectsQuery.data?.data ?? []).map((project) => ({
            value: project.id,
            label: project.name,
            icon: LuFolderOpen,
            ...statusFields(getProjectOriginStatus(project.status)),
          })),
          isLoading: projectsQuery.isLoading,
          isError: projectsQuery.isError,
          total: projectsQuery.data?.total,
        };
      case "discipline":
        return {
          options: (disciplinesQuery.data?.data ?? []).map((discipline) => ({ value: discipline.id, label: discipline.name, icon: LuBookOpen })),
          isLoading: disciplinesQuery.isLoading,
          isError: disciplinesQuery.isError,
          total: disciplinesQuery.data?.total,
        };
      case "evaluation":
        return {
          options: (evaluationsQuery.data?.data ?? []).map((evaluation: ReportEvaluationOrigin) => ({
            value: evaluation.id,
            label: evaluation.projectName ?? "Projeto removido",
            description: evaluationDescription(evaluation.evaluatorName, evaluation.formTitle, restricted),
            icon: LuClipboardCheck,
            ...statusFields(getEvaluationOriginStatus(evaluation.status)),
          })),
          isLoading: evaluationsQuery.isLoading,
          isError: evaluationsQuery.isError,
          total: evaluationsQuery.data?.total,
        };
      default:
        return NONE;
    }
  }, [kind, restricted, projectsQuery.data, projectsQuery.isLoading, projectsQuery.isError, disciplinesQuery.data, disciplinesQuery.isLoading, disciplinesQuery.isError, evaluationsQuery.data, evaluationsQuery.isLoading, evaluationsQuery.isError]);
}

const matches = (option: ReportOriginOption, term: string | undefined) =>
  !term || `${option.label} ${option.description ?? ""}`.toLocaleLowerCase("pt-BR").includes(term.toLocaleLowerCase("pt-BR"));

// Apresentação: poucos itens, carregados de uma vez (as mesmas consultas das telas da apresentação) e filtrados aqui.
function usePresentationOriginSource(presentationId: string | undefined, kind: ReportOriginKind | null, term: string | undefined): OriginSourceResult {
  const projectsQuery = useListPresentationProjects(kind === "project" ? presentationId : undefined);
  const detailQuery = useGetPresentation(kind === "discipline" ? presentationId : undefined);
  // Resultado completo da gestão: traz cada avaliação com projeto, formulário e avaliador.
  const resultsQuery = useGetPresentationResults(presentationId, { enabled: kind === "evaluation" });

  return useMemo(() => {
    const pick = (options: ReportOriginOption[], isLoading: boolean, isError: boolean): OriginSourceResult => ({
      options: options.filter((option) => matches(option, term)),
      isLoading,
      isError,
    });
    switch (kind) {
      case "project":
        return pick(
          (projectsQuery.data?.data ?? []).map((project) => ({ value: project.id, label: project.name, icon: LuFolderOpen })),
          projectsQuery.isLoading,
          projectsQuery.isError,
        );
      case "discipline":
        return pick(
          (detailQuery.data?.data?.disciplines ?? []).map((discipline) => ({ value: discipline.id, label: discipline.name, icon: LuBookOpen })),
          detailQuery.isLoading,
          detailQuery.isError,
        );
      case "evaluation":
        return pick(
          (resultsQuery.data?.data?.evaluations ?? [])
            .filter((evaluation) => evaluation.status === "completed")
            .map((evaluation) => ({
              value: evaluation.id,
              label: evaluation.projectName,
              description: evaluationDescription(evaluation.evaluatorName, evaluation.formTitle, false),
              icon: LuClipboardCheck,
            })),
          resultsQuery.isLoading,
          resultsQuery.isError,
        );
      default:
        return NONE;
    }
  }, [kind, term, projectsQuery.data, projectsQuery.isLoading, projectsQuery.isError, detailQuery.data, detailQuery.isLoading, detailQuery.isError, resultsQuery.data, resultsQuery.isLoading, resultsQuery.isError]);
}

// Opções do "Filtro de origem" (passo 2) por tipo de relatório — RDN §2: projeto, avaliação ou disciplina (opcional)
// da origem; os tipos que cobrem a origem inteira não escolhem nada. Cada contexto busca nas suas próprias listas.
export function useReportOriginOptions({ origin, type, restricted = false, search }: UseReportOriginOptionsParams): UseReportOriginOptionsResult {
  const term = search?.trim() || undefined;
  const typeKind = REPORT_TYPE_ORIGIN[type].kind;
  const kind = typeKind === "event" ? null : typeKind;
  const isEvent = origin.context === "event";

  const eventSource = useEventOriginSource(origin.id, isEvent ? kind : null, term, restricted);
  const presentationSource = usePresentationOriginSource(isEvent ? undefined : origin.id, isEvent ? null : kind, term);
  const source = isEvent ? eventSource : presentationSource;

  return {
    options: source.options,
    isLoading: source.isLoading && !term,
    isError: source.isError,
    searchable: !!term || (source.total ?? source.options.length) > ORIGIN_OPTIONS_LIMIT,
  };
}

export default useReportOriginOptions;
