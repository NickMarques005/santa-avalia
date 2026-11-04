import { EventRolePermissionsMap, EventPermissionPreset } from "./event.permissions.types";
import { EventRole, EventVisibility } from "./event.structure.types";
import type { ScoringMode } from "@/features/form/types/form-scoring.types";
import type { SubmissionMode } from "@/features/form/types/form-settings.types";

// Avisos automáticos do evento. O CANAL (in-app/push/e-mail) é decisão de cada usuário
// (notificationPreferences); aqui o evento só decide se o aviso existe e quem da organização o recebe.
export interface EventNotificationSettings {
  // Cargos (da conta) de membros que, além dos organizadores, recebem os avisos de gestão
  // (início, lembrete de 1h, "falta pouco" e encerramento)
  notifyRoles?: EventRole[];
  reminders?: {
    beforeStart?: boolean; // lembretes de 24h e 1h antes do início
    endingSoon?: boolean; // "falta pouco para acabar"
    pendingEvaluations?: boolean; // cobrança diária de avaliações pendentes
  };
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
  // Como as notas dos avaliadores viram a nota do projeto (ausente = média simples). Travado após publicar o evento.
  consolidationMethod?: "simpleMean" | "weightedMean";
  // Diferença (em pontos da escala do formulário) a partir da qual uma avaliação é sinalizada como outlier.
  // null/ausente = detecção desligada. Travado após publicar o evento.
  outlierThresholdPoints?: number | null;
  // Depois que o evento termina, o avaliador vê a nota e a posição dos projetos que avaliou.
  resultsVisibleToEvaluators?: boolean;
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

// Padrões do evento para os formulários dele. Ausente/null = vale a preferência pessoal de quem edita
// (FormGlobalSettings); definido = o evento vence. Só `autoVersioningEnabled` é política em tempo de execução
// (servidor); `defaultQuestionsRequired` vale no builder para perguntas novas e os demais são sementes na CRIAÇÃO do
// formulário (não reescrevem os existentes). `null` = "voltar à preferência pessoal" (o PATCH faz merge: omitir a
// chave não limparia o valor salvo).
export interface EventFormBuilderSettings {
  autoVersioningEnabled?: boolean | null;
  defaultQuestionsRequired?: boolean | null;
  defaultScoringMode?: ScoringMode | null;
  defaultMaxScore?: number | null;
  defaultSubmissionMode?: SubmissionMode | null;
  defaultConfirmationMessage?: string | null;
  requireJustificationBelowAverage?: boolean | null;
  // Nota média de referência da justificativa (em branco = metade da nota máxima)
  defaultAverageScore?: number | null;
  showWeightsToEvaluator?: boolean | null;
  allowGeneralComment?: boolean | null;
}

// Configurações de feedback e transparência dos resultados
export interface EventFeedbackSettings {
  // Habilita o módulo de feedback geral do evento
  enabled?: boolean;
  // Se true, participantes externos podem deixar comentários públicos
  allowPublicComments?: boolean;
  // Se true, feedbacks ficam anônimos
  anonymousFeedback?: boolean;
}

// Configurações de colaboração em tempo real (Yjs/CRDT)
export interface EventCollaborationSettings {
  // Onde mostrar a presença social (quem está online / editando). Ausente = ligado. Só afeta a exibição:
  // o acompanhamento dos avaliadores no evento em andamento (online/ausente) não depende disto.
  presence?: {
    live?: boolean; // evento em andamento
    edit?: boolean; // edição do evento
    formBuilder?: boolean; // form builder dos formulários do evento
  };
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
    primaryColor?: string | null;
    logoImageId?: string | null;
    logoUrl?: string | null;
    showLogo?: boolean | null;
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
