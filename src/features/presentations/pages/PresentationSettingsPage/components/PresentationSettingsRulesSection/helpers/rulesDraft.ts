import type { PresentationSettings } from "@/features/presentations/types/presentation.types";
import { DEFAULT_MAX_GRADE, FORM_WEIGHT_RANGE, MAX_GRADE_RANGE, TIMER_MINUTES_RANGE } from "../constants";
import type { RulesDraft, RulesForm } from "../types";

const numberOrNull = (raw: string) => (raw.trim() === "" ? null : Number(raw.replace(",", ".")));

export const toRulesDraft = (settings: PresentationSettings | undefined): RulesDraft => {
  const weights = settings?.grading?.formWeights ?? null;
  const comment = settings?.forms?.allowGeneralComment;
  return {
    mode: settings?.evaluation?.mode ?? "free",
    timerMinutes: settings?.evaluation?.projectTimerMinutes == null ? "" : String(settings.evaluation.projectTimerMinutes),
    allowEditAfterSubmit: settings?.evaluation?.allowEditAfterSubmit !== false,
    maxGrade: String(settings?.grading?.maxGrade ?? DEFAULT_MAX_GRADE),
    passingGrade: settings?.grading?.passingGrade == null ? "" : String(settings.grading.passingGrade),
    syncFormGrades: settings?.grading?.syncFormGrades !== false,
    weightsEnabled: !!weights?.length,
    weights: Object.fromEntries((weights ?? []).map((w) => [w.formId, String(w.weight)])),
    generalComment: comment == null ? "inherit" : comment ? "on" : "off",
  };
};

/** Nota máxima do rascunho; inválida ou em branco cai no padrão (a validação avisa no salvar). */
export const maxGradeOf = (draft: RulesDraft) => {
  const value = Number(draft.maxGrade);
  return Number.isInteger(value) && value >= MAX_GRADE_RANGE.min ? value : DEFAULT_MAX_GRADE;
};

export const weightOf = (draft: RulesDraft, formId: string) => Number(draft.weights[formId] || 0);

export const totalWeightOf = (draft: RulesDraft, forms: RulesForm[]) =>
  forms.reduce((sum, form) => sum + weightOf(draft, form.id), 0);

// Só o que mudou em relação ao salvo vai no payload. Retorna a mensagem de erro quando algum valor é inválido.
export const buildRulesPayload = (draft: RulesDraft, saved: RulesDraft, forms: RulesForm[]): PresentationSettings | string => {
  const settings: PresentationSettings = {};
  if (draft.mode !== saved.mode) settings.evaluation = { mode: draft.mode };

  if (draft.timerMinutes !== saved.timerMinutes) {
    const minutes = numberOrNull(draft.timerMinutes);
    if (minutes !== null && (!Number.isInteger(minutes) || minutes < TIMER_MINUTES_RANGE.min || minutes > TIMER_MINUTES_RANGE.max)) {
      return `O tempo por projeto vai de ${TIMER_MINUTES_RANGE.min} a ${TIMER_MINUTES_RANGE.max} minutos (número inteiro).`;
    }
    settings.evaluation = { ...settings.evaluation, projectTimerMinutes: minutes };
  }

  if (draft.allowEditAfterSubmit !== saved.allowEditAfterSubmit) {
    settings.evaluation = { ...settings.evaluation, allowEditAfterSubmit: draft.allowEditAfterSubmit };
  }

  if (draft.maxGrade !== saved.maxGrade) {
    const maxGrade = numberOrNull(draft.maxGrade);
    if (maxGrade === null || !Number.isInteger(maxGrade) || maxGrade < MAX_GRADE_RANGE.min || maxGrade > MAX_GRADE_RANGE.max) {
      return `A nota máxima vai de ${MAX_GRADE_RANGE.min} a ${MAX_GRADE_RANGE.max} (número inteiro).`;
    }
    settings.grading = { maxGrade };
  }

  // O corte é checado sempre que ele ou a escala mudam: precisa ficar entre 0 e a nota máxima (exclusive).
  if (draft.passingGrade !== saved.passingGrade || draft.maxGrade !== saved.maxGrade) {
    const passingGrade = numberOrNull(draft.passingGrade);
    const maxGrade = maxGradeOf(draft);
    if (passingGrade !== null && (Number.isNaN(passingGrade) || passingGrade <= 0 || passingGrade >= maxGrade)) {
      return `A nota de corte precisa ser maior que 0 e menor que a nota máxima (${maxGrade}).`;
    }
    if (draft.passingGrade !== saved.passingGrade) settings.grading = { ...settings.grading, passingGrade };
  }

  if (draft.syncFormGrades !== saved.syncFormGrades) {
    settings.grading = { ...settings.grading, syncFormGrades: draft.syncFormGrades };
  }

  const weightsChanged =
    draft.weightsEnabled !== saved.weightsEnabled || JSON.stringify(draft.weights) !== JSON.stringify(saved.weights);
  if (weightsChanged) {
    if (draft.weightsEnabled) {
      const outOfRange = forms.some((form) => {
        const weight = weightOf(draft, form.id);
        return weight < FORM_WEIGHT_RANGE.min || weight > FORM_WEIGHT_RANGE.max;
      });
      if (outOfRange) return `Cada peso vai de ${FORM_WEIGHT_RANGE.min} a ${FORM_WEIGHT_RANGE.max}.`;
      if (totalWeightOf(draft, forms) <= 0) return "Dê peso maior que zero a pelo menos um formulário.";
    }
    settings.grading = {
      ...settings.grading,
      formWeights: draft.weightsEnabled ? forms.map((form) => ({ formId: form.id, weight: weightOf(draft, form.id) })) : null,
    };
  }

  if (draft.generalComment !== saved.generalComment) {
    settings.forms = { allowGeneralComment: draft.generalComment === "inherit" ? null : draft.generalComment === "on" };
  }
  return settings;
};
