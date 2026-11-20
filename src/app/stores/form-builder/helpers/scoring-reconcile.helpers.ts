import type { FormBuilderStore } from "../types";
import type { FormSection } from "@/features/form/types/form.types";
import { reconcileScoringAfterStructureChange } from "@/shared/lib/scoring/distribution";
import { syncSectionsWeightUpdatedToYDoc } from "../middlewares/yjsSync.middleware";
import { getFormSettingsMaxScore } from "./form-query.helpers";
import { updateStateWithSections } from "./form-sync.helpers";

type StoreSet = (fn: (state: FormBuilderStore) => Partial<FormBuilderStore>) => void;

/**
 * Chamar no fim de toda ação que muda a ESTRUTURA (mover/colar/duplicar/remover pergunta ou seção, trocar tipo), com as
 * seções de ANTES da ação, e antes de gravar o histórico (o snapshot já sai fechado): refaz os pesos para as perguntas
 * somarem a seção e as seções somarem a nota máxima, e replica no Y.Doc. Ver `reconcileScoringAfterStructureChange`.
 */
export const reconcileScoringInStore = (set: StoreSet, get: () => FormBuilderStore, before: FormSection[]): void => {
  const after = get().sections.sections;
  const next = reconcileScoringAfterStructureChange(before, after, getFormSettingsMaxScore(get().settings.settings));
  if (next === after) return;

  set((state) => updateStateWithSections(state, next));
  syncSectionsWeightUpdatedToYDoc(
    get(),
    next.filter((section, index) => section !== after[index]).map((section) => section.id),
  );
};
