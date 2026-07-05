import { EventRolePermissionsMap } from "./event.permissions.types";
import { EventRole, EventVisibility } from "./event.structure.types";

// Configurações do chat/comunicação interna do evento
export interface EventChatSettings {
  // Habilita ou desabilita o chat para este evento
  enabled: boolean;
  // Tempo em dias que as mensagens ficam armazenadas (null = indefinido)
  retentionDays?: number | null;
  // Se true, mensagens passam por moderação antes de serem exibidas
  moderationEnabled?: boolean;
}

// Configurações de notificações do evento
// Emails são exclusivamente operacionais para a equipe organizadora
// Confirmações individuais para membros não existem — fluxo é via WebSocket
export interface EventNotificationSettings {
  // Envia email para os roles em notifyRoles quando um novo membro entra no evento
  emailOnMemberJoined?: boolean;
  // Envia email para os roles em notifyRoles quando um projeto é submetido/validado
  emailOnProjectSubmission?: boolean;
  // Papéis que recebem os emails operacionais acima
  notifyRoles?: EventRole[];
  // Habilita notificações push via web para membros do evento
  pushEnabled?: boolean;
  // Frequência do digest de notificações (immediate = em tempo real)
  digestFrequency?: "immediate" | "daily" | "weekly";
}

// Configurações de entrada de membros no evento
export interface EventRegistrationSettings {
  // Habilita ou desabilita solicitações de entrada no evento (entry_request)
  // Eventos private podem desabilitar isso — apenas entry_invite funciona
  enabled: boolean;
  // Se true, organizador precisa aprovar cada solicitação de entrada manualmente
  requireApproval?: boolean;
  // Limite máximo de membros (null = sem limite)
  maxParticipants?: number | null;
  // Data limite para entrada de membros no formato ISO (null = sem prazo)
  registrationDeadline?: string | null;
}

// Configurações do processo de avaliação
export interface EventEvaluationSettings {
  // Se true, o nome do avaliador fica oculto para os avaliados e demais participantes
  anonymous?: boolean;
  // Número total de rodadas de avaliação (padrão: 1)
  // Cada rodada gera uma nova instância de Evaluation com round: N
  multipleRounds?: number;
  // Se true, os feedbacks das avaliações ficam visíveis para o público do evento
  feedbackVisibleToPublic?: boolean;
}

// Configurações de submissão de projetos
export interface EventSubmissionSettings {
  // Se true, membros com canManageResources podem editar projetos mesmo após o prazo
  allowEditsAfterDeadline?: boolean;
}

// Configurações do form builder dentro do evento
export interface EventFormBuilderSettings {
  // Campos obrigatórios em todos os formulários do evento (ex: ["grade", "comment"])
  requiredFields?: string[];
  // Se true, avaliadores podem reabrir e editar avaliações já submetidas
  // enquanto a rodada estiver aberta e o evento in_progress (SubmissionMode: "singleWithRevision")
  allowEditsAfterSubmit?: boolean;
  // Número máximo de colaboradores simultâneos editando um formulário via Yjs
  maxCollaboratorsPerBuild?: number;
}

// Configurações de feedback e transparência dos resultados
export interface EventFeedbackSettings {
  // Habilita o módulo de feedback geral do evento
  enabled?: boolean;
  // Se true, todos os avaliadores podem ver os resultados consolidados dos demais
  resultsVisibleToAllEvaluators?: boolean;
  // Se true, participantes externos podem deixar comentários públicos
  allowPublicComments?: boolean;
  // Se true, feedbacks ficam anônimos
  anonymousFeedback?: boolean;
}

// Configurações de colaboração em tempo real (Yjs/CRDT)
export interface EventCollaborationSettings {
  // Exibe quem está online no evento (awareness via Redis + Socket.IO)
  presenceEnabled?: boolean;
  // Mostra os cursores dos outros usuários durante a edição colaborativa de formulários
  showCursors?: boolean;
}

// Configurações do que é exibido na página pública do evento
// Controla o que visitantes e membros autenticados veem ao acessar o evento publicado
export interface EventDisplaySettings {
  // Exibe a lista de projetos submetidos na página pública do evento
  showProjects?: boolean;
  // Exibe as disciplinas relacionadas ao evento
  showDisciplines?: boolean;
  // Exibe a lista de membros participantes
  showMembers?: boolean;
}

// Agrupamento de todas as configurações do evento
export interface EventSettings {
  // Visibilidade do evento (public, private, unlisted)
  visibility?: EventVisibility;
  // Mapa de permissões por papel — sobrescreve os defaults do sistema
  roles?: EventRolePermissionsMap;
  display?: EventDisplaySettings;
  chat?: EventChatSettings;
  registration?: EventRegistrationSettings;
  notifications?: EventNotificationSettings;
  evaluation?: EventEvaluationSettings;
  submissions?: EventSubmissionSettings;
  formBuilder?: EventFormBuilderSettings;
  feedback?: EventFeedbackSettings;
  collaboration?: EventCollaborationSettings;
}
