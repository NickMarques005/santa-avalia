import { useEffect } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";

/**
 * Hook para sincronizar o estado de collapse das seções durante drag and drop.
 *
 * Quando qualquer seção está sendo arrastada, todas as seções são colapsadas
 * automaticamente para facilitar a visualização e o drop.
 */
export const useBuilderDndCollapseSync = () => {
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const { isDraggingAnySection } = useBuilderDnd();
  const { collapseSection, isSectionCollapsed } = useFormBuilderCollapse();

  useEffect(() => {
    if (isDraggingAnySection) {
      // Colapsa todas as seções durante drag
      sections.forEach((section) => {
        if (!isSectionCollapsed(section.id)) {
          collapseSection(section.id);
        }
      });
    }
    // Nota: Não expandimos automaticamente após o drag terminar
    // para dar ao usuário controle sobre quando expandir
  }, [isDraggingAnySection, sections, collapseSection, isSectionCollapsed]);
};
