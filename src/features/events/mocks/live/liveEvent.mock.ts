import type { EventLiveData } from "@/features/events/types/event.live.types";
import type { Evaluation } from "@/features/evaluations/types/evaluation.types";
import {
  MOCK_CURRENT_EVALUATOR_ID,
  MOCK_LIVE_EVENT_ID,
  MOCK_LIVE_EVENT_SLUG,
  buildLiveEvaluations,
  buildLiveEventPeriodBounds,
  buildLiveMembers,
  buildLiveOccurrences,
  buildLiveOnlineMembers,
} from "./liveEventFixtures";
import {
  computeLiveDashboardStats,
  computeLiveUserStats,
} from "@/features/events/helpers/live/computeLiveDashboardStats";

const HOUR = 60 * 60 * 1000;

// Permissões fixas simulando um organizador logado — troque isOrganizer/
// canManageSettings/canGrade aqui pra simular a visão de um avaliador comum
// durante desenvolvimento manual (não há troca de papel via UI ainda).
function buildMockPermissions(): EventLiveData["permissions"] {
  return {
    isOrganizer: true,
    isUserMember: true,
    canManageSettings: true,
    canManageResources: true,
    canGrade: true,
    canExportData: true,
    canGenerateReports: true,
    canManageLifecycle: true,
  };
}

// Mirror da Tarefa 6 (RDN de encerramento, ainda não implementada no
// backend real — ver progress/RDN-reports-postevento.md): ao encerrar,
// avaliações que não terminaram "completed" são travadas como
// "not_evaluated". Sem isso, o mock do evento encerrado herdaria a mesma
// distribuição "em andamento" do fixture e as estatísticas do pós-evento
// (painel de encerramento) não fechariam com a garantia que a RDN assume.
function applyEventCompletionLock(evaluations: Evaluation[]): Evaluation[] {
  return evaluations.map((evaluation) =>
    evaluation.status === "completed" || evaluation.status === "no_show"
      ? evaluation
      : { ...evaluation, status: "not_evaluated" },
  );
}

function buildEventLiveData(
  slug: string,
  status: EventLiveData["status"],
): EventLiveData {
  const now = new Date();
  const occurrences = buildLiveOccurrences(now);
  const rawEvaluations = buildLiveEvaluations();
  const evaluations =
    status === "completed" ? applyEventCompletionLock(rawEvaluations) : rawEvaluations;
  const onlineMembers = buildLiveOnlineMembers();
  const periodBounds = buildLiveEventPeriodBounds(now);

  return {
    id: MOCK_LIVE_EVENT_ID,
    name: "Feira de Ciências e Tecnologia 2025",
    slug,
    shortDescription:
      "Mostra de projetos inovadores de alunos do ensino médio e superior",
    description:
      "A Feira de Ciências e Tecnologia 2025 reúne os melhores projetos desenvolvidos por estudantes, com foco em inovação, sustentabilidade e impacto social.",
    status,
    imageUrl:
      "https://u-szeged.hu/site/upload/2025/11/eloadas_tik_20251114_kariko___katalin_szegeden_w_2711.jpg",
    period: {
      startDate: periodBounds.startDate,
      endDate: periodBounds.endDate,
      timezone: "America/Sao_Paulo",
      slots: [],
    },
    location: {
      name: "Centro de Convenções Tech Hub",
      address: "Av. Paulista, 1000 - Bela Vista, São Paulo - SP",
      latitude: -23.561414,
      longitude: -46.65649,
    },
    effectiveStartAt: new Date(now.getTime() - 6 * HOUR).toISOString(),
    effectiveEndAt: new Date(
      status === "completed" ? now.getTime() - HOUR : now.getTime() + 4 * HOUR,
    ).toISOString(),
    memberCount: 14,
    projectCount: 9,
    members: buildLiveMembers(),
    activeNowCount: onlineMembers.length,
    onlineMembers,
    occurrences,
    settings: {
      evaluation: {
        anonymous: false,
        multipleRounds: 1,
        feedbackVisibleToPublic: true,
      },
      notifications: {
        emailOnMemberJoined: true,
        notifyRoles: ["organizador", "avaliador"],
        pushEnabled: true,
        digestFrequency: "immediate",
      },
      submissions: { allowEditsAfterDeadline: false },
      collaboration: { presenceEnabled: true, showCursors: true },
    },
    permissions: buildMockPermissions(),
    dashboard: computeLiveDashboardStats(evaluations),
    userStats: computeLiveUserStats(evaluations, MOCK_CURRENT_EVALUATOR_ID),
    publishedAt: new Date(now.getTime() - 7 * 24 * HOUR).toISOString(),
    startedAt: new Date(now.getTime() - 6 * HOUR).toISOString(),
    completedAt: status === "completed" ? new Date(now.getTime() - HOUR).toISOString() : null,
    createdAt: new Date(now.getTime() - 30 * 24 * HOUR).toISOString(),
    updatedAt: now.toISOString(),
  };
}

export function buildMockLiveEvent(slug?: string): EventLiveData {
  return buildEventLiveData(slug || MOCK_LIVE_EVENT_SLUG, "in_progress");
}

export function buildMockCompletedLiveEvent(slug?: string): EventLiveData {
  return buildEventLiveData(slug || MOCK_LIVE_EVENT_SLUG, "completed");
}

// `?mockStatus=completed` na URL da rota /em-andamento/:slug permite testar
// manualmente o painel de encerramento (RDN §4.3) sem depender de uma
// transição real de evento — ver plano, seção 2.1.
export async function fetchLiveEventBySlug(
  slug: string,
): Promise<EventLiveData> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (slug !== MOCK_LIVE_EVENT_SLUG) {
    throw new Error("Evento não encontrado");
  }

  const forceCompleted =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("mockStatus") ===
      "completed";

  return forceCompleted
    ? buildMockCompletedLiveEvent(slug)
    : buildMockLiveEvent(slug);
}
