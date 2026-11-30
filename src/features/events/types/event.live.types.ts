import { EventPeriod, Occurrence } from "@/shared/types/common/period/period.types";
import { EventLocation, EventStatus } from "../../../shared/types/event/event.structure.types";
import type { EventCompactMember } from "../../../shared/types/event/event.view.types";
import type { EventLifecycleInfo } from "./event.lifecycle.types";
import type { EventCompactResourceBucket } from "../../../shared/types/event/event.compact.resources.types";
import type { DisciplineItem } from "@/shared/types/discipline/discipline.types";
import type { CompactProjectViewItemData } from "@/shared/types/project/project.item.types";
import {
  EventCollaborationSettings,
  EventEvaluationSettings,
  EventNotificationSettings,
  EventReportsSettings,
  EventSubmissionSettings,
} from "../../../shared/types/event/event.settings.types";

// Subconjunto de EventSettings relevante para a aba "Configurações" do evento
// em andamento (RDN Evento em Andamento §5.2) — visibility/roles/registration/
// formBuilder/feedback ficam fora do escopo dessa superfície (edição só faz
// sentido antes do evento começar, ou o risco de alterar no meio é alto
// demais — ver RDN §5.2 pra justificativa por grupo).
export interface EventLiveSettings {
  evaluation?: EventEvaluationSettings;
  notifications?: EventNotificationSettings;
  submissions?: EventSubmissionSettings;
  collaboration?: EventCollaborationSettings;
  // Painel de pós-evento: `allowEvaluatorSelfReports` decide se o avaliador
  // comum vê a geração restrita (RDN Relatórios §5.1) e `appearance` é o
  // default de cor/logo do painel de geração (§7).
  reports?: EventReportsSettings;
}

// Flags de permissão já resolvidas pro usuário logado — vêm prontas do
// backend (RDN: "um fetch só"), nunca recalculadas no client a partir de
// EventRolePermissionsMap (esse cálculo pertence ao contexto de Edit).
export interface EventLivePermissions {
  isOrganizer: boolean;
  isUserMember: boolean;
  canManageSettings: boolean;
  canManageResources: boolean;
  canGrade: boolean;
  canExportData: boolean;
  // Espelha EventRolePermissionsMap.canGenerateReports (RDN Relatórios §5.1),
  // já resolvido pro usuário logado — controla a seção de relatórios do
  // painel de pós-evento.
  canGenerateReports: boolean;
  // Iniciar antes / encerrar / estender / cancelar — o mesmo `canPublish` que as rotas do backend exigem.
  canManageLifecycle: boolean;
  // Vê o andamento de TODOS os avaliadores (alertas do painel): organizador, canManageEvaluations ou
  // canManageResources — sem isso o backend responde 403 em /live/alerts.
  canViewAlerts: boolean;
  // Vê o resultado consolidado (nota, ranking) do evento — o mesmo `canManageEvaluations` de `GET /events/:id/results`.
  canViewResults: boolean;
  // Bloquear/desbloquear, marcar não compareceu e abrir a avaliação de terceiros — o `canManageEvaluations` que o
  // backend exige nessas rotas (`canManageResources` sozinho não basta).
  canManageEvaluations: boolean;
  // Duplicar o evento (o `canEditEvent` de `POST /events/:id/duplicate`).
  canEditEvent: boolean;
  // Mexe nas sessões no editar evento (o `canManageSessions` das rotas de sessão).
  canManageSessions: boolean;
}

export interface EventLiveDashboardStats {
  // Avaliações previstas: as que existem + 1 por vínculo aguardando (aberto sem ninguém / designado sem avaliador).
  totalScheduledEvaluations: number;
  // Vínculos abertos que ninguém pegou — avaliação pendente que ainda não tem documento.
  openAwaitingCount: number;
  // Vínculos designados sem avaliador — pendência de gestão.
  unassignedAssignmentCount: number;
  // Vínculos abertos que já têm avaliação mas ainda aceitam avaliador novo: não são pendências, mas impedem o
  // "tudo concluído" até as vagas serem encerradas. `openClosableCount` = os que já podem ser encerrados (≥1 concluída).
  openAcceptingCount?: number;
  openClosableCount?: number;
  // Projetos com algo por fazer (não iniciada, atrasada, em andamento ou vínculo aguardando).
  pendingProjectCount: number;
  // Só as enviadas COM nota. Para "falta avaliação?" / progresso NÃO compare com o total: use `summarizeLiveWork`
  // (grupo não compareceu é realizada sem nota e ficaria contada como faltando).
  completedCount: number;
  pendingCount: number;
  // Não iniciadas cuja sessão já terminou (atrasadas) — fora de pendingCount.
  overdueCount: number;
  inProgressCount: number;
  notEvaluatedCount: number;
  noShowCount: number;
  // Projetos do evento cujas avaliações (todos os vínculos form×projeto, em
  // todas as sessões) estão 100% concluídas — o total de projetos vem de
  // EventLiveData.projectCount.
  evaluatedProjectCount: number;
  // Avaliadores únicos com pelo menos uma avaliação no evento — alimenta o
  // card "Total de avaliadores" do painel de pós-evento.
  evaluatorCount: number;
}

// Estatísticas do usuário logado — alimenta o painel de encerramento (RDN
// §4.3) sem precisar de um fetch adicional no momento da transição.
export interface EventLiveUserStats {
  evaluationsCompletedByUser: number;
  projectsEvaluatedByUser: number;
}

// Espelha EventViewData (event.view.types.ts), mas para o modo "ao vivo":
// tudo que o header + as abas Geral/Projetos/Avaliações/Configurações
// precisam, resolvido num único fetch — nada aqui deveria exigir uma
// segunda chamada só para renderizar a casca da página.
// Prévia de disciplinas e projetos da aba Geral (até 6 projetos / 30 disciplinas) — `total` traz a contagem real.
export interface EventLiveResources {
  projects: EventCompactResourceBucket<CompactProjectViewItemData>;
  disciplines: EventCompactResourceBucket<DisciplineItem>;
}

export interface EventLiveData {
  id: string;
  name: string;
  slug: string;
  shortDescription?: string | null;
  description?: string | null;
  status: EventStatus;
  imageUrl?: string | null;
  period?: EventPeriod | null;
  location?: EventLocation | null;
  effectiveStartAt?: string | null;
  effectiveEndAt?: string | null;
  // Fim prorrogado (Fase 2) — o fim que vale é getScheduledEndAt(event).
  extendedEndAt?: string | null;

  memberCount: number;
  projectCount: number;
  // Prévia dos membros (não a lista completa — o total é memberCount), pra
  // renderizar AvatarGroup sem um fetch extra.
  members: EventCompactMember[];
  // "Membros ativos agora" (RDN §3.1.1) — snapshot inicial da presença, mesmo
  // shape de EventPresenceUpdatePayload (onlineCount/onlineMembers). Mocado
  // por enquanto; no futuro alimentado pela room event:{id} do socket.
  activeNowCount: number;
  onlineMembers: EventCompactMember[];

  occurrences: Occurrence[];

  resources: EventLiveResources;

  settings?: EventLiveSettings;
  permissions: EventLivePermissions;
  dashboard: EventLiveDashboardStats;
  userStats: EventLiveUserStats;

  // Marcos do ciclo de vida — alimentam a "Jornada do Evento" da aba Geral.
  // startedAt/completedAt são o momento real da transição de status (não o
  // horário planejado de effectiveStartAt/effectiveEndAt).
  publishedAt?: string | null;
  startedAt?: string | null;
  completedAt?: string | null;
  // Resultados liberados ao público/participantes (Fase 6) — vem para todos os membros; `null` = não publicados.
  resultsPublishedAt?: string | null;

  // Estado operacional + ações possíveis + pendências. Só vem para quem pode gerenciar o ciclo de vida
  // (`permissions.canManageLifecycle`); `null` para os demais.
  lifecycle?: EventLifecycleInfo | null;

  createdAt: string;
  updatedAt: string;
}
