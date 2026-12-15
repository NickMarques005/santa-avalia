import type { Award, AwardCandidate, AwardIcon, AwardPayload, AwardRuleType } from "@/features/awards/types/award.types";

// Mesma tolerância do backend (`awardWinners.helper.ts`): a prévia do formulário tem de bater com o servidor.
const EPSILON = 1e-6;

export interface AwardFormValues {
  name: string;
  description: string;
  icon: AwardIcon;
  ruleType: AwardRuleType;
  /** Nota mínima na escala do dono, como digitada. */
  minScore: string;
  disciplineIds: string[];
  includedProjectIds: string[];
  excludedProjectIds: string[];
}

const round2 = (value: number) => Math.round(value * 100) / 100;

export const toAwardFormValues = (award: Award | null, maxScore: number): AwardFormValues => ({
  name: award?.name ?? "",
  description: award?.description ?? "",
  icon: award?.icon ?? "trophy",
  ruleType: award?.rule.type ?? "manual",
  minScore: award?.rule.minPercentage == null ? "" : String(round2((award.rule.minPercentage * maxScore) / 100)),
  disciplineIds: award?.rule.disciplineIds ?? [],
  includedProjectIds: award?.includedProjectIds ?? [],
  excludedProjectIds: award?.excludedProjectIds ?? [],
});

const parseScore = (raw: string) => (raw.trim() === "" ? null : Number(raw.replace(",", ".")));

/** Mensagem do primeiro problema, ou `null` se dá para salvar. */
export const validateAwardForm = (values: AwardFormValues, maxScore: number): string | null => {
  if (!values.name.trim()) return "Dê um nome à premiação.";
  if (values.ruleType === "minGrade") {
    const score = parseScore(values.minScore);
    if (score === null || !Number.isFinite(score) || score < 0 || score > maxScore) {
      return `Informe a nota mínima entre 0 e ${maxScore}.`;
    }
  }
  return null;
};

export const toAwardPayload = (values: AwardFormValues, maxScore: number): AwardPayload => {
  const rule = values.ruleType === "minGrade";
  const score = parseScore(values.minScore);
  return {
    name: values.name.trim(),
    description: values.description.trim() || null,
    icon: values.icon,
    rule: {
      type: values.ruleType,
      minPercentage: rule && score !== null ? round2(Math.min(100, (score / maxScore) * 100)) : null,
      disciplineIds: rule ? values.disciplineIds : [],
    },
    includedProjectIds: values.includedProjectIds,
    // Exclusão só tem efeito sobre a regra: sem regra, a lista manual já é a palavra final.
    excludedProjectIds: rule ? values.excludedProjectIds : [],
  };
};

/** O projeto entra pela regra? (nota mínima em percentual + filtro de disciplina). */
export const matchesAwardRule = (payload: AwardPayload, candidate: AwardCandidate): boolean => {
  const { rule } = payload;
  if (rule.type !== "minGrade" || rule.minPercentage === null || candidate.finalPercentage === null) return false;
  if (candidate.finalPercentage + EPSILON < rule.minPercentage) return false;
  return rule.disciplineIds.length === 0 || candidate.disciplineIds.some((id) => rule.disciplineIds.includes(id));
};

export type AwardCandidateState = "rule" | "manual" | "excluded" | "out";

/** Situação de cada candidato no formulário: premiado pela regra, à mão, tirado da regra ou de fora. */
export const candidateState = (payload: AwardPayload, candidate: AwardCandidate): AwardCandidateState => {
  if (matchesAwardRule(payload, candidate)) {
    return payload.excludedProjectIds.includes(candidate.projectId) ? "excluded" : "rule";
  }
  return payload.includedProjectIds.includes(candidate.projectId) ? "manual" : "out";
};

/** Marcar/desmarcar: projeto da regra vai e volta da lista de excluídos; os demais, da lista manual. */
export const toggleCandidate = (values: AwardFormValues, payload: AwardPayload, candidate: AwardCandidate): AwardFormValues => {
  const toggle = (ids: string[]) =>
    ids.includes(candidate.projectId) ? ids.filter((id) => id !== candidate.projectId) : [...ids, candidate.projectId];
  return matchesAwardRule(payload, candidate)
    ? { ...values, excludedProjectIds: toggle(values.excludedProjectIds) }
    : { ...values, includedProjectIds: toggle(values.includedProjectIds) };
};
