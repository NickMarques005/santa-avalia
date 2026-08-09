// presentation.types.ts
import { WithAudit } from "../../../shared/types/audit/audit.types";
import { WithLifecycle } from "../../../shared/types/lifecycle/lifecycle.types";
import { CompactAppUser } from "../../user/types/user.types";
import { DynamicImage } from "../../../shared/types/features/image/image.types";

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
  startDate?: string;
  /** Data e hora de encerramento estimada (ISO string) */
  endDate?: string;
  /** Timezone IANA. Ex: "America/Sao_Paulo" */
  timezone?: string;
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
 * Projeto dentro de uma apresentação.
 * Entidade independente dos projetos de eventos.
 */
export interface PresentationProject {
  id: string;

  /** ID da apresentação à qual pertence */
  presentationId: string;

  /** Nome do projeto */
  name: string;

  /** Descrição do projeto */
  description?: string | null;

  /** Imagem de capa do projeto */
  image?: DynamicImage;

  /** Membros do grupo (alunos) */
  groupMembers?: PresentationProjectMember[];

  /**
   * IDs dos formulários vinculados a este projeto.
   * Formulários são do type "presentation".
   */
  formIds?: string[];

  /**
   * Nota final consolidada do projeto.
   * Calculada pelo sistema a partir das avaliações — não editável diretamente.
   */
  totalGrade?: number | null;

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

/** Base da apresentação sem auditoria/lifecycle */
export interface PresentationBase {
  id: string;

  /** Nome da apresentação */
  name: string;

  /** Descrição breve */
  description?: string | null;

  /** Imagem de capa da apresentação */
  image?: DynamicImage;

  /** Status atual */
  status: PresentationStatus;

  /** Período estimado (início/fim) */
  period?: PresentationPeriod;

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
  image?: DynamicImage;
  status: PresentationStatus;
  period?: PresentationPeriod;
  creatorId: string;
  participantCount: number;
  projectCount: number;
  createdAt?: string;
  updatedAt?: string;
}