// presentation.types.ts
import { WithAudit } from "../../../shared/types/audit/audit.types";
import { WithLifecycle } from "../../../shared/types/lifecycle/lifecycle.types";
import { CompactAppUser } from "../../user/types/user.types";
import { DynamicImage } from "../../../shared/types/features/image/image.types";
import type { EditDisciplineItem } from "../../events/types/edit/discipline/discipline.types";

// =================================
// ENUMS / UNION TYPES
// =================================

/**
 * Status da apresentação.
 *
 * draft       → em preparação, não iniciada
 * in_progress → iniciada manualmente pelo criador
 * finished    → encerrada manualmente pelo criador ou gerente/admin participante
 */
export type PresentationStatus = "draft" | "in_progress" | "finished";

/**
 * Situação do projeto na apresentação — derivada no backend (avaliações + vez do modo sequencial), nunca gravada.
 * Mesmos estados do projeto de evento, sem rascunho, mais "apresentando"/"apresentado" do modo sequencial.
 */
export type PresentationProjectStatus =
  | "scheduled"
  | "presenting"
  | "presented"
  | "in_progress"
  | "evaluated"
  | "incomplete"
  | "not_evaluated";

// =================================
// PERÍODO
// =================================

/**
 * Período estimado da apresentação.
 * Serve para organização e histórico — não ativa nem desativa automaticamente.
 * Pode ser editado durante a apresentação por gerente/admin participante.
 */
export interface PresentationPeriod {
  /** Data e hora de início estimada (ISO string) */
  startDate?: string | null;
  /** Data e hora de encerramento estimada (ISO string) */
  endDate?: string | null;
  /** Timezone IANA. Ex: "America/Sao_Paulo" */
  timezone?: string | null;
}

// =================================
// PROJETO DE APRESENTAÇÃO
// =================================

/**
 * Membro do grupo de alunos do projeto.
 * São dados de alunos — não são usuários do app.
 */
export interface PresentationProjectMember {
  /** Nome completo do aluno */
  name: string;
  /** Email do aluno (opcional) */
  email?: string | null;
  /** Registro acadêmico do aluno (opcional) */
  ra?: string | null;
  /** Indica se é o líder/responsável do grupo */
  isLeader?: boolean;
}

/**
 * Cronômetro do projeto ("Tempo por projeto"). `elapsedMs` vale no instante `syncedAt` (carimbado no cliente ao
 * receber) — enquanto `running`, o tempo atual é `elapsedMs + (agora − syncedAt)`, sem depender do relógio do servidor.
 */
export interface PresentationProjectTimer {
  running: boolean;
  elapsedMs: number;
  /** Quem fez a última ação (null na pausa automática sem autor). */
  updatedBy: string | null;
  updatedAt: string | null;
  syncedAt?: number;
}

/**
 * Projeto dentro de uma apresentação.
 * Entidade independente dos projetos de eventos.
 */
/** Cópia de form vinculada ao projeto (compartilhada pelos projetos da apresentação). */
export interface PresentationProjectForm {
  id: string;
  title: string;
  /** A versão da biblioteca mudou depois da cópia. */
  outdated?: boolean;
  /** A origem ainda existe publicada (dá para gerar cópia nova). */
  originAvailable?: boolean;
}

export type PresentationFormSyncSkipReason = "not_linked" | "up_to_date" | "origin_unavailable" | "not_owner";

export interface PresentationFormSyncResult {
  updated: Array<{ from: string; to: string }>;
  skipped: Array<{ formId: string; reason: PresentationFormSyncSkipReason }>;
}

export interface PresentationProject {
  id: string;

  /** ID da apresentação à qual pertence */
  presentationId: string;

  /** Nome do projeto */
  name: string;

  /** Descrição do projeto */
  description?: string | null;

  /** Imagem de capa do projeto */
  image?: DynamicImage | null;

  /** Membros do grupo (alunos) */
  groupMembers?: PresentationProjectMember[];

  /**
   * IDs dos formulários vinculados a este projeto — cópias (type "presentation") dos
   * forms da biblioteca, uma por apresentação, compartilhadas entre os projetos.
   */
  formIds?: string[];

  /** Cópias vinculadas com o título (o backend preenche junto com formIds). */
  forms?: PresentationProjectForm[];

  /** Disciplinas da apresentação vinculadas a este projeto. */
  disciplineIds?: string[];

  /** Situação derivada (ver PresentationProjectStatus). */
  status?: PresentationProjectStatus;

  /**
   * Nota final consolidada do projeto.
   * Calculada pelo sistema a partir das avaliações — não editável diretamente.
   */
  totalGrade?: number | null;

  /** Cronômetro (null = nunca iniciado). */
  timer?: PresentationProjectTimer | null;

  createdAt?: string;
  updatedAt?: string;
}

// =================================
// PARTICIPANTE
// =================================

/**
 * Participante da apresentação.
 * Usuário do app adicionado diretamente pelo criador — sem fluxo de convite.
 */
export interface PresentationParticipant {
  /** Dados compactos do usuário */
  user: CompactAppUser;

  /** Data em que foi adicionado à apresentação (ISO string) */
  joinedAt: string;

  /**
   * true se o participante pode editar o período e encerrar a apresentação.
   * Disponível apenas para participantes com cargo gerente ou administrador.
   */
  canManage?: boolean;
}

// =================================
// APRESENTAÇÃO
// =================================

// =================================
// CONFIGURAÇÕES (PLANO_CONFIGURACOES_APRESENTACAO)
// =================================

export interface PresentationSettings {
  evaluation?: {
    /** "sequential" = um projeto por vez (gestão conduz). Só muda em rascunho. */
    mode?: "free" | "sequential";
    /** Cronômetro por projeto, em minutos; null = sem cronômetro. */
    projectTimerMinutes?: number | null;
    /** Avaliador pode reenviar a avaliação enviada até encerrar (padrão: true). */
    allowEditAfterSubmit?: boolean;
  };
  grading?: {
    /** Escala da nota final (resultado, ranking e corte); padrão 10. Só muda no rascunho. */
    maxGrade?: number;
    /** Nota de corte: maior que 0 e menor que `maxGrade`; null = sem Aprovado/Reprovado. */
    passingGrade?: number | null;
    /**
     * "Padronizar notas dos formulários" (padrão: ligado): as cópias usam a nota máxima e o corte como escala e
     * média. Desligado, cada formulário mantém a própria escala e a nota é convertida no resultado. Só no rascunho.
     */
    syncFormGrades?: boolean;
    /** Peso relativo por formulário; null = média simples. */
    formWeights?: Array<{ formId: string; weight: number }> | null;
  };
  forms?: {
    /** null = vale o de cada formulário. */
    allowGeneralComment?: boolean | null;
  };
}

/** Base da apresentação sem auditoria/lifecycle */
export interface PresentationBase {
  id: string;

  /** Nome da apresentação */
  name: string;

  /** Descrição breve */
  description?: string | null;

  /** Imagem de capa da apresentação */
  image?: DynamicImage | null;

  /** Status atual */
  status: PresentationStatus;

  /** Período estimado (início/fim) — `startDate` é o agendamento (início continua manual) */
  period?: PresentationPeriod | null;

  /** Disciplinas próprias da apresentação (mesmo modelo do evento) — só no detalhe. */
  disciplines?: EditDisciplineItem[];

  /**
   * ID do usuário que criou a apresentação.
   * Tem controle total — pode editar, iniciar, encerrar, deletar.
   */
  creatorId: string;

  /**
   * IDs dos participantes (usuários do app).
   * Adicionados diretamente, sem fluxo de aprovação.
   */
  participantIds: string[];

  /**
   * IDs dos projetos desta apresentação.
   * Projetos são entidades independentes dos projetos de eventos.
   */
  projectIds: string[];

  /**
   * Data/hora em que a apresentação foi iniciada manualmente (ISO string).
   * Preenchido ao mudar status para in_progress.
   */
  startedAt?: string | null;

  /**
   * Data/hora em que a apresentação foi encerrada manualmente (ISO string).
   * Preenchido ao mudar status para finished.
   */
  finishedAt?: string | null;

  settings?: PresentationSettings;

  /** Modo "um projeto por vez": o projeto da vez (null = nenhum) e os que já tiveram vez (seguem abertos). */
  currentProjectId?: string | null;
  presentedProjectIds?: string[];

  // Campos populados pelo backend — não persistidos diretamente
  /** Participantes com dados completos (populate de participantIds) */
  participants?: PresentationParticipant[];

  /** Projetos com dados completos (populate de projectIds) */
  projects?: PresentationProject[];
}

/**
 * Apresentação completa persistida no banco.
 * Combina base + auditoria + lifecycle (soft delete).
 */
export type Presentation = WithAudit<WithLifecycle<PresentationBase>>;

// =================================
// COMPACT (PARA LISTAGENS)
// =================================

/**
 * Versão compacta da apresentação para listagens.
 * Sem projetos e participantes completos.
 */
export interface CompactPresentation {
  id: string;
  name: string;
  description?: string | null;
  image?: DynamicImage | null;
  status: PresentationStatus;
  period?: PresentationPeriod | null;
  creatorId: string;
  participantCount: number;
  projectCount: number;
  createdAt?: string;
  updatedAt?: string;
}
// =================================
// AVALIAÇÕES (GET /presentations/:id/evaluations)
// =================================

export interface PresentationEvaluationItem {
  id: string;
  projectId: string;
  formId: string;
  evaluator: { id: string; name: string; avatar: string | null; isExternal?: boolean };
  /** É do usuário logado. */
  isMine: boolean;
  status: "scheduled" | "available" | "in_progress" | "completed" | "no_show" | "not_evaluated" | "overdue";
  /** Nota final — de outra pessoa só chega para quem gerencia. */
  finalGrade: number | null;
  submittedAt: string | null;
  updatedAt: string | null;
}

// =================================
// RESULTADO (GET /presentations/:id/results)
// =================================

export interface PresentationProjectResult {
  projectId: string;
  name: string;
  /** 0–10 (avaliações → formulário → projeto, média simples ou ponderada); null = sem nota. */
  grade: number | null;
  /** Pela nota de corte; null = sem corte ou sem nota. */
  passed?: boolean | null;
  /** 1 = melhor; empate divide a posição; null = sem nota. */
  position: number | null;
  submittedCount: number;
  totalCount: number;
  forms: Array<{ formId: string; title: string; grade: number | null; submittedCount: number; totalCount: number }>;
}

export interface PresentationResultEvaluation {
  id: string;
  projectId: string;
  projectName: string;
  formId: string;
  formTitle: string;
  evaluatorId: string;
  evaluatorName: string;
  isExternal?: boolean;
  status: string;
  /** 0–10; null = não enviada ou sem nota. */
  grade: number | null;
  generalFeedback: string | null;
  submittedAt: string | null;
}

/** Apresentação que usa uma cópia de um formulário da biblioteca (aviso nas configurações do formulário). */
export interface PresentationFormUsage {
  id: string;
  name: string;
  status: PresentationStatus;
  maxGrade: number;
  passingGrade: number | null;
  syncFormGrades: boolean;
  /** Cópia deste form na apresentação (o id que o sync recebe). */
  copyId: string;
  projectCount: number;
  /** A cópia ficou atrás da versão atual da biblioteca. */
  outdated: boolean;
  /** Dá para atualizar agora: desatualizada, apresentação em rascunho e o usuário a gerencia. */
  canSync: boolean;
}

export interface PresentationResults {
  status: PresentationStatus;
  /** Ainda em andamento (só a gestão vê). */
  isPartial: boolean;
  finishedAt: string | null;
  /** Escala das notas do resultado (0–maxGrade). */
  maxGrade: number;
  passingGrade?: number | null;
  /** A nota do projeto usa os pesos por formulário. */
  weighted?: boolean;
  projects: PresentationProjectResult[];
  /** Gestão: todas; participante: só as próprias. */
  evaluations: PresentationResultEvaluation[];
}
