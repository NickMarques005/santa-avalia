import { DisciplineItem } from "../../disciplines/types/discipline.types";
import { PublicProjectItemData } from "./project.item.types";

/**
 * Tipo completo para a página de detalhes de projeto público.
 * Estende PublicProjectItemData com dados adicionais necessários
 * para renderizar a página de detalhes.
 */
export interface PublicProjectDetails extends PublicProjectItemData {

  /** Disciplinas compactas vinculadas ao projeto */
  disciplines?: DisciplineItem[];

  /** IDs das avaliações recebidas */
  evaluationIds?: string[];

  /** Avaliações resumidas (sem carregar o formulário completo) */
  evaluations?: ProjectCompactEvaluation[];

  /** URL da imagem do evento ao qual pertence */
  eventAvatarUrl?: string | null;

  /** Descrição longa/completa do projeto */
  longDescription?: string | null;
}

/**
 * Avaliação resumida para exibição na página de detalhes do projeto.
 * Não é a entidade Evaluation completa — é apenas uma view para o público.
 */
export interface ProjectCompactEvaluation {
  id: string;
  /** Nome do avaliador */
  evaluatorName: string;
  /** Avatar do avaliador */
  evaluatorAvatar?: string | null;
  /**
   * Status público da avaliação.
   * Subconjunto de EvaluationStatus — expõe apenas os estados relevantes
   * "in_progress" ou "paused" que são de interesse somente de colaboradores.
   */
  status: "completed" | "not_evaluated" | "no_show";
  finalGrade?: number | null;
  generalFeedback?: string | null;
  submittedAt?: string | null;
  formSnapshotUrl?: string | null;
}
