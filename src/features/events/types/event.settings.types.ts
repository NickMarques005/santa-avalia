import { EventRolePermissionsMap, EventPermissionPreset } from "./event.permissions.types";
import { EventRole, EventVisibility } from "./event.structure.types";

// Configurações de notificações do evento
// Emails são exclusivamente operacionais para a equipe organizadora
// Confirmações individuais para membros não existem — fluxo é via WebSocket
export interface EventNotificationSettings {
  // Envia email para os roles em notifyRoles quando um novo membro entra no evento
  emailOnMemberJoined?: boolean;
  // Envia email para os roles em notifyRoles quando um projeto é finalizado
  // (todas as avaliações concluídas) — depende do domínio Evaluation, que
  // ainda não computa esse estado de verdade.
  emailOnProjectFinalized?: boolean;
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
  // Organizadores podem adicionar membros direto (sem convite/aceite).
  // Distinto de requireApproval — esse campo é sobre a AÇÃO DO ORGANIZADOR
  // de adicionar outra pessoa, requireApproval é sobre o AUTOSSERVIÇO de
  // quem pede pra entrar (entry_request).
  allowDirectAdd?: boolean;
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
  // "assigned": avaliação de um FormAssignment só é liberada dentro da janela
  // da EventSession designada a ele. "free" (default): designação de sessão
  // é opcional/decorativa, avaliação liberada durante todo o EventPeriod.
  // Só editável enquanto o evento está em draft (mesma trava do período) —
  // ver progress/RDN-3H-event-sessions.md.
  sessionMode?: "assigned" | "free";
}

// Prazo de avaliação dos projetos do evento e o que acontece depois dele —
// não existe "aluno" nesse app pra "submeter" nada; é sempre staff
// (organizador/gerente/avaliador) editando dados do projeto.
export interface EventSubmissionSettings {
  // Prazo (ISO date) até quando o projeto precisa estar pronto pra avaliação.
  // Referenciado por allowEditsAfterDeadline — sem trava real ainda (depende
  // do domínio Evaluation, que não existe de verdade hoje).
  deadline?: string | null;
  // Se true, membros com canManageResources podem editar dados do PROJETO
  // (nome, descrição, grupo, disciplinas — não a avaliação em si) mesmo
  // depois de `deadline`, pra viabilizar que o projeto seja avaliado.
  allowEditsAfterDeadline?: boolean;
}

// Configurações do form builder dentro do evento
export interface EventFormBuilderSettings {
  // Campos obrigatórios em todos os formulários do evento (ex: ["grade", "comment"])
  requiredFields?: string[];
  // Se true, avaliadores podem reabrir e editar a PRÓPRIA AVALIAÇÃO
  // (nota/comentário) já enviada, enquanto a rodada estiver aberta e o
  // evento in_progress (SubmissionMode: "singleWithRevision") — diferente de
  // EventSubmissionSettings.allowEditsAfterDeadline, que é sobre editar os
  // dados do projeto em si, não a avaliação.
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

// Configurações da funcionalidade de Relatórios para este evento
// (progress/RDN-reports-postevento.md §5.1/§7).
export interface EventReportsSettings {
  // Se true, um avaliador sem `canGenerateReports` ainda pode gerar o
  // próprio relatório "evaluation" (só das avaliações que ele fez) — sempre
  // efêmero (`persist` forçado false), sem acesso a agendamento nem magic
  // link.
  allowEvaluatorSelfReports?: boolean;
  // Tema mínimo aplicado por padrão a todos os relatórios gerados para este
  // evento. Pode ser sobrescrito pontualmente no momento da geração — sem
  // entidade `ReportTheme` própria, sem presets, sem compartilhamento.
  appearance?: {
    primaryColor?: string;
    logoUrl?: string;
  };
}

// Agrupamento de todas as configurações do evento
export interface EventSettings {
  // Visibilidade do evento (public, private, unlisted)
  visibility?: EventVisibility;
  // Quando != "custom", `roles` é derivado deste preset no servidor e a
  // matriz de permissões fica travada (só leitura) na UI de edição. Ausente
  // em eventos criados antes desta feature — tratado como "custom".
  permissionPreset?: EventPermissionPreset;
  // Mapa de permissões por papel — sobrescreve os defaults do sistema
  roles?: EventRolePermissionsMap;
  display?: EventDisplaySettings;
  registration?: EventRegistrationSettings;
  notifications?: EventNotificationSettings;
  evaluation?: EventEvaluationSettings;
  submissions?: EventSubmissionSettings;
  formBuilder?: EventFormBuilderSettings;
  feedback?: EventFeedbackSettings;
  collaboration?: EventCollaborationSettings;
  reports?: EventReportsSettings;
}
