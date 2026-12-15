// Espelha `domains/awards` do backend (`AwardDto` / `AwardsListDto`).

export type AwardOwnerType = "event" | "presentation";
export interface AwardOwner {
  type: AwardOwnerType;
  id: string;
}

export type AwardIcon = "trophy" | "medal" | "star" | "ribbon" | "crown" | "lightbulb";
export type AwardRuleType = "manual" | "minGrade";

export interface AwardRule {
  type: AwardRuleType;
  /** Nota mínima em percentual (0–100); a UI digita na escala do dono. */
  minPercentage: number | null;
  disciplineIds: string[];
}

export interface AwardWinner {
  projectId: string;
  name: string;
  slug: string | null;
  image: string | null;
  /** rule = entrou pela regra; manual = incluído à mão. */
  source: "rule" | "manual";
  /** Só para a gestão. */
  score: number | null;
}

export interface Award {
  id: string;
  name: string;
  description: string | null;
  icon: AwardIcon;
  order: number;
  rule: AwardRule;
  includedProjectIds: string[];
  excludedProjectIds: string[];
  ruleMatchCount: number;
  winners: AwardWinner[];
}

export interface AwardCandidate {
  projectId: string;
  name: string;
  image: string | null;
  score: number | null;
  finalPercentage: number | null;
  disciplineIds: string[];
}

export interface AwardsList {
  published: boolean;
  /** Escala da nota do dono. */
  maxScore: number;
  items: Award[];
  /** Só para a gestão. */
  candidates: AwardCandidate[];
  disciplines: { id: string; name: string }[];
}

export interface AwardPayload {
  name: string;
  description: string | null;
  icon: AwardIcon;
  rule: AwardRule;
  includedProjectIds: string[];
  excludedProjectIds: string[];
}
