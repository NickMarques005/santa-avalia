import { useEffect, useMemo, useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { getErrorMessage } from "@/shared/utils/error/getErrorMessage";
import { useUpdatePresentation } from "@/features/presentations/services/presentation.api";
import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";
import { buildRulesPayload, maxGradeOf, toRulesDraft, totalWeightOf, weightOf } from "../helpers/rulesDraft";
import type { RulesDraft, RulesForm } from "../types";

// Rascunho das regras: espelha o salvo, acompanha as edições e salva só o que mudou.
export const usePresentationRulesDraft = (presentation: Presentation, projects: PresentationProject[]) => {
  const { success, error } = useRequestToast();
  const updateMutation = useUpdatePresentation();

  const saved = useMemo(() => toRulesDraft(presentation.settings), [presentation.settings]);
  const [draft, setDraft] = useState(saved);
  useEffect(() => setDraft(saved), [saved]);
  const patch = (changes: Partial<RulesDraft>) => setDraft((current) => ({ ...current, ...changes }));

  // Cópias vinculadas (únicas): é sobre elas que os pesos valem.
  const forms = useMemo<RulesForm[]>(() => {
    const byId = new Map<string, string>();
    projects.forEach((project) => (project.forms ?? []).forEach((form) => byId.set(form.id, form.title)));
    return [...byId.entries()].map(([id, title]) => ({ id, title }));
  }, [projects]);

  const payload = buildRulesPayload(draft, saved, forms);
  const hasChanges = typeof payload === "string" || Object.keys(payload).length > 0;
  const totalWeight = totalWeightOf(draft, forms);
  const percentOf = (formId: string) => (totalWeight > 0 ? Math.round((weightOf(draft, formId) / totalWeight) * 100) : 0);

  const save = async () => {
    if (typeof payload === "string") return error(payload);
    try {
      await updateMutation.mutateAsync({ presentationId: presentation.id, payload: { settings: payload } });
      success("As configurações foram salvas.", "Apresentação atualizada");
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível salvar as configurações."));
    }
  };

  return { draft, patch, forms, percentOf, maxGrade: maxGradeOf(draft), hasChanges, save, isSaving: updateMutation.isPending };
};
