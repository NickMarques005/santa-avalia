import { useState } from "react";
import {
  LuCalendar,
  LuClipboardCheck,
  LuClipboardList,
  LuFileText,
  LuFolderOpen,
} from "react-icons/lu";
import type { HeaderSearchGroup } from "@/shared/components/overlay/popover/HeaderSearchPopover";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import {
  buildFormDetailPath,
  buildProjectDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CompleteFormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import { formStatusLabelMap } from "@/features/form/constants/form-status.map.labels";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import useGlobalSearch, { GLOBAL_SEARCH_MIN_CHARS } from "./useGlobalSearch";

export const GLOBAL_SEARCH_PLACEHOLDER =
  "Buscar eventos, projetos, avaliações…";
export const GLOBAL_SEARCH_IDLE_DESCRIPTION =
  "Encontre eventos, projetos, avaliações, formulários e relatórios que você pode acessar. Avaliações aparecem pelo nome do projeto.";

/**
 * Estado da busca global (texto, debounce, query) já no formato do `HeaderSearchPopover`.
 * O gatilho (lupa do header, campo/ícone da sidebar) fica com quem usa.
 */
export function useGlobalSearchState() {
  const [value, setValue] = useState("");
  const query = useDebouncedValue(value.trim(), 300);
  const { data, isFetching, isError, refetch } = useGlobalSearch(query);

  const groups: HeaderSearchGroup[] = [
    {
      key: "events",
      title: "Eventos",
      items: (data?.events ?? []).map((event) => ({
        id: event.id,
        to: getEventViewPath(event.id),
        name: event.name,
        meta: getEventStatusDisplay(event.status).label,
        imageUrl: event.imageUrl,
        icon: LuCalendar,
      })),
    },
    {
      key: "projects",
      title: "Projetos",
      items: (data?.projects ?? []).map((project) => ({
        id: project.id,
        to: buildProjectDetailPath(project.eventId, project.id),
        name: project.name,
        meta: project.eventName,
        imageUrl: project.avatarUrl,
        icon: LuFolderOpen,
      })),
    },
    {
      key: "evaluations",
      title: "Avaliações",
      items: (data?.evaluations ?? []).map((evaluation) => ({
        id: evaluation.id,
        // O detalhe mostra a visão certa (avaliador ou gestão) — quem decide é o back.
        to: CompleteEvaluationsPaths.EVALUATION_DETAIL.replace(
          ":evaluationId",
          evaluation.id,
        ),
        name: evaluation.projectName,
        meta: [
          evaluation.isMine ? "Sua avaliação" : "Avaliação do evento",
          evaluation.eventName,
        ]
          .filter(Boolean)
          .join(" · "),
        icon: LuClipboardCheck,
      })),
    },
    {
      key: "forms",
      title: "Formulários",
      items: (data?.forms ?? []).map((form) => ({
        id: form.id,
        // Quem não edita (sem canManageResources no evento) vai para o detalhe em Recursos.
        to:
          !form.canEdit && form.eventId
            ? buildFormDetailPath(form.eventId, form.id)
            : `${CompleteFormBuilderPaths.BUILD_FORM}/${form.id}`,
        name: form.title,
        meta: form.status ? formStatusLabelMap[form.status] : null,
        icon: LuClipboardList,
      })),
    },
    {
      key: "reports",
      title: "Relatórios",
      items: (data?.reports ?? []).map((report) => ({
        id: report.id,
        to: `${CompleteDesktopPaths.LIBRARY_REPORTS}/${report.id}`,
        name: report.title,
        meta: report.format?.toUpperCase(),
        icon: LuFileText,
      })),
    },
  ];

  return {
    value,
    onChange: setValue,
    query,
    minChars: GLOBAL_SEARCH_MIN_CHARS,
    groups,
    isFetching,
    isError,
    onRetry: () => void refetch(),
    placeholder: GLOBAL_SEARCH_PLACEHOLDER,
    idleDescription: GLOBAL_SEARCH_IDLE_DESCRIPTION,
  };
}
