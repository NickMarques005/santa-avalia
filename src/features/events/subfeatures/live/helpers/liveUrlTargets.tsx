import { LuCalendarClock, LuFolder } from "react-icons/lu";
import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
import type { LiveFilterTargets } from "@/features/events/types/event.live.project.types";

// `?sessionId=` / `?projectId=` das abas Projetos e Avaliações do live: cada id vira um pill removível e o fallback da
// lista vazia fala da sessão/projeto pelo nome. Os nomes vêm do backend (`targets`), resolvidos no evento inteiro.

export interface LiveUrlTargets {
  sessionIds: string[];
  projectIds: string[];
  targets?: LiveFilterTargets;
  /** Resposta ainda não chegou (ou é a anterior, em placeholder): id sem nome é "carregando", não "inexistente". */
  isResolving: boolean;
}

// "A", "A e B", "A, B e C"
const joinNames = (names: string[]) =>
  names.length > 1 ? `${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}` : (names[0] ?? "");

export function resolveLiveUrlTargets({ sessionIds, projectIds, targets, isResolving }: LiveUrlTargets) {
  const sessionName = (id: string) => targets?.sessions.find((session) => session.id === id)?.title;
  const projectName = (id: string) => targets?.projects.find((project) => project.id === id)?.name;

  const sessionNames = sessionIds.flatMap((id) => sessionName(id) ?? []);
  const projectNames = projectIds.flatMap((id) => projectName(id) ?? []);
  // Só conta como inexistente depois da resposta certa: sem isso o pill piscaria "não encontrada" a cada troca.
  const missingSessions = !isResolving && sessionIds.length > 0 && sessionNames.length === 0;
  const missingProjects = !isResolving && projectIds.length > 0 && projectNames.length === 0;

  const buildPills = (onRemove: (kind: "session" | "project", id: string) => void): ActiveFilterPill[] => [
    ...sessionIds.map((id) => ({
      id: `session-${id}`,
      label: `Sessão: ${sessionName(id) ?? (isResolving ? "…" : "não encontrada")}`,
      icon: <LuCalendarClock size={14} />,
      onCancel: () => onRemove("session", id),
    })),
    ...projectIds.map((id) => ({
      id: `project-${id}`,
      label: `Projeto: ${projectName(id) ?? (isResolving ? "…" : "não encontrado")}`,
      icon: <LuFolder size={14} />,
      onCancel: () => onRemove("project", id),
    })),
  ];

  return {
    hasAny: sessionIds.length > 0 || projectIds.length > 0,
    hasSessions: sessionIds.length > 0,
    hasProjects: projectIds.length > 0,
    /** "Manhã" / "Manhã e Tarde" */
    sessionList: joinNames(sessionNames),
    /** "Robô" / "Robô e Água" */
    projectList: joinNames(projectNames),
    isPluralSessions: sessionIds.length > 1,
    isPluralProjects: projectIds.length > 1,
    missingSessions,
    missingProjects,
    buildPills,
  };
}

export type ResolvedLiveUrlTargets = ReturnType<typeof resolveLiveUrlTargets>;
