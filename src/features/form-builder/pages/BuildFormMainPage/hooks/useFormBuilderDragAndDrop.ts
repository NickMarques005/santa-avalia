import { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { FormSection } from "@/shared/types/features/form/form.types";
import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { FormContent } from "@/shared/types/features/form/form-content.types";

interface DragData {
  type?: FormQuestionType;
  sectionId?: string;
  questionId?: string;
}

export function useFormBuilderDnd() {
  const addSection = useFormBuilderStore((s) => s.addSection);
  const addQuestion = useFormBuilderStore((s) => s.addQuestion);
  const reorderSections = useFormBuilderStore((s) => s.reorderSections);
  const reorderQuestions = useFormBuilderStore((s) => s.reorderContent);

  const handleDragStart = (event: DragStartEvent) => {
    const { id } = event.active;
    console.log("Drag started:", id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const activeData = active.data?.current as DragData | undefined;
    const overData = over.data?.current as DragData | undefined;

    // Caso 1: Arrastar field da toolbox para uma seção existente
    if (activeId.startsWith("toolbox:") && overId.startsWith("section:")) {
      const fieldType = activeData?.type;
      const targetSectionId = overId.replace("section:", "");

      if (fieldType) {
        addQuestion(targetSectionId, fieldType);
        console.log(`Added ${fieldType} to section ${targetSectionId}`);
      }
      return;
    }

    // Caso 2: Arrastar field da toolbox para a área de canvas
    if (activeId.startsWith("toolbox:") && overId === "canvas-root") {
      const fieldType = activeData?.type;

      if (fieldType) {
        addSection("Nova seção");

        // Pega o estado atualizado do store
        const state = useFormBuilderStore.getState();
        const sections = state.sections.sections;
        const lastSection = sections[sections.length - 1];

        if (lastSection) {
          addQuestion(lastSection.id, fieldType);
          console.log(`Created section ${lastSection.id} and added ${fieldType}`);
        }
      }
      return;
    }

    // Caso 3: Reordenar seções
    if (activeId.startsWith("section:") && overId.startsWith("section:")) {
      const state = useFormBuilderStore.getState();
      const sections = state.sections.sections;
      const sectionIds = sections.map((s: FormSection) => s.id);

      const activeIndex = sectionIds.indexOf(activeId.replace("section:", ""));
      const overIndex = sectionIds.indexOf(overId.replace("section:", ""));

      if (activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
        const newOrder = [...sectionIds];
        const [removed] = newOrder.splice(activeIndex, 1);
        newOrder.splice(overIndex, 0, removed);

        reorderSections(newOrder);
        console.log("Reordered sections", newOrder);
      }
      return;
    }

    // Caso 4: Reordenar questões dentro da mesma seção
    if (activeData?.sectionId && overData?.sectionId) {
      const { sectionId: activeSectionId, questionId: activeQuestionId } = activeData;
      const { sectionId: overSectionId, questionId: overQuestionId } = overData;

      if (
        activeSectionId === overSectionId &&
        activeQuestionId &&
        overQuestionId
      ) {
        const state = useFormBuilderStore.getState();
        const section = state.sections.sections.find((s: FormSection) => s.id === activeSectionId);

        if (section) {
          const questionIds = section.content.map((q: FormContent) => q.id);
          const activeIndex = questionIds.indexOf(activeQuestionId);
          const overIndex = questionIds.indexOf(overQuestionId);

          if (activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
            const newOrder = [...questionIds];
            const [removed] = newOrder.splice(activeIndex, 1);
            newOrder.splice(overIndex, 0, removed);

            reorderQuestions(activeSectionId, newOrder);
            console.log("Reordered questions in section", activeSectionId, newOrder);
          }
        }
      }
      return;
    }
  };

  return {
    handleDragStart,
    handleDragEnd,
  };
}
