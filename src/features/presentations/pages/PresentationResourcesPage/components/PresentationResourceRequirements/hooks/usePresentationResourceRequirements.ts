import { useMemo } from "react";
import { getPresentationSetupSteps } from "@/features/presentations/helpers/presentationSetup";
import { useExternalInvites } from "@/features/external-evaluation/services/externalInvites.api";
import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";
import { RESOURCE_SECTION_IDS } from "../../../constants";
import type { RequirementItem, RequirementsSummary } from "../types";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const buildSummary = (presentation: Presentation, done: number, total: number): RequirementsSummary => {
  if (presentation.status === "in_progress") {
    return { done, total, tone: "locked", title: "Apresentação em andamento", description: "Projetos e formulários ficam travados até encerrar." };
  }
  if (presentation.status === "finished") {
    return { done, total, tone: "locked", title: "Apresentação encerrada", description: "Os recursos ficam disponíveis só para consulta." };
  }
  const missing = total - done;
  return missing === 0
    ? { done, total, tone: "ready", title: "Pronta para iniciar", description: "Os requisitos obrigatórios estão completos." }
    : {
        done,
        total,
        tone: "pending",
        title: `${missing === 1 ? "Falta 1 requisito" : `Faltam ${missing} requisitos`} para iniciar`,
        description: "Projetos e formulários são obrigatórios.",
      };
};

// Requisitos obrigatórios (os mesmos do botão Iniciar e do backend) + recursos complementares com contagem.
export const usePresentationResourceRequirements = (
  presentation: Presentation,
  projects: PresentationProject[],
  canManage: boolean,
) => {
  // Mesma chave de cache da seção de avaliadores externos: não gera requisição a mais.
  const invitesQuery = useExternalInvites({ kind: "presentation", presentationId: presentation.id }, canManage);
  const activeInvites = (invitesQuery.data?.data ?? []).filter((invite) => invite.status === "active").length;

  return useMemo(() => {
    const steps = getPresentationSetupSteps(presentation, projects);
    const isDone = (id: "projects" | "forms") => steps.find((step) => step.id === id)?.done ?? false;
    const withForm = projects.filter((p) => p.formIds?.length).length;
    const memberCount = presentation.participants?.length ?? presentation.participantIds.length;
    const disciplineCount = presentation.disciplines?.length ?? 0;

    const required: RequirementItem[] = [
      {
        id: "projects",
        label: "Projetos",
        meta: projects.length ? plural(projects.length, "projeto", "projetos") : "Nenhum projeto",
        status: isDone("projects") ? "done" : "pending",
        targetId: RESOURCE_SECTION_IDS.projects,
      },
      {
        id: "forms",
        label: "Formulários",
        meta: projects.length === 0 ? "Depende de projetos" : `${withForm} de ${plural(projects.length, "projeto", "projetos")}`,
        status: projects.length === 0 ? "locked" : isDone("forms") ? "done" : "pending",
        targetId: RESOURCE_SECTION_IDS.projects,
      },
    ];

    // Membros: o criador sozinho não conta (mesma regra da etapa "Adicionar avaliadores" da visão geral).
    const complementary: RequirementItem[] = [
      {
        id: "members",
        label: "Membros",
        meta: memberCount > 1 ? plural(memberCount, "membro", "membros") : "Só você",
        status: memberCount > 1 ? "done" : "empty",
        targetId: RESOURCE_SECTION_IDS.members,
      },
      ...(canManage
        ? [
            {
              id: "externalEvaluators" as const,
              label: "Avaliadores externos",
              meta: activeInvites ? plural(activeInvites, "convite ativo", "convites ativos") : "Nenhum convidado",
              status: activeInvites ? ("done" as const) : ("empty" as const),
              targetId: RESOURCE_SECTION_IDS.externalEvaluators,
            },
          ]
        : []),
      {
        id: "disciplines",
        label: "Disciplinas",
        meta: disciplineCount ? plural(disciplineCount, "vinculada", "vinculadas") : "Nenhuma vinculada",
        status: disciplineCount ? "done" : "empty",
        targetId: RESOURCE_SECTION_IDS.disciplines,
      },
    ];

    const done = required.filter((item) => item.status === "done").length;
    return { summary: buildSummary(presentation, done, required.length), required, complementary };
  }, [presentation, projects, canManage, activeInvites]);
};
