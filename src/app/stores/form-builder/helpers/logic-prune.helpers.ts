import type { FormBuilderStore } from "../types";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import { pruneDanglingLogic } from "@/shared/lib/form-flow/pruneDanglingLogic";
import { syncFormToYDoc } from "../middlewares/yjsSync.middleware";
import { updateStateWithSections } from "./form-sync.helpers";

type StoreSet = (fn: (state: FormBuilderStore) => Partial<FormBuilderStore>) => void;

/**
 * Chamar logo depois de apagar pergunta/seção ou de mudar as opções de uma pergunta (e ANTES de gravar o histórico, para o
 * snapshot já sair limpo): remove condições e destinos de fluxo que apontavam para o que sumiu e replica o ajuste no Y.Doc.
 */
export const pruneDanglingLogicInStore = (set: StoreSet, get: () => FormBuilderStore): void => {
  const before = get().sections.sections;
  const after = pruneDanglingLogic(before);
  if (after === before) return;

  set((state) => updateStateWithSections(state, after));

  after.forEach((section, index) => {
    const previous = before[index];
    if (section === previous) return;
    if (section.flow !== previous.flow) syncFormToYDoc(get(), "updateSectionFlow", [section.id], undefined);
    section.content.forEach((content, contentIndex) => {
      if (content !== previous.content[contentIndex] && isFormQuestion(content)) {
        syncFormToYDoc(get(), "updateQuestion", [section.id, content.id], undefined);
      }
    });
  });
};
