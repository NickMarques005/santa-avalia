import React, { useMemo } from "react";
import { LuDownload } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import TemplateExportDestinationStep from "../TemplateExportDestinationStep";
import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";
import { SingleFormTemplateExportFloatingPanelProps } from "./types";

// Mesma estrutura de SingleFormExportFloatingPanel (form-builder), pra
// Form_Template — sem picker, sem fetch: o template completo (com
// `sections`) já vem de fora (FormTemplatesPage já o tem em mãos pra
// renderizar o card).
const SingleFormTemplateExportFloatingPanel: React.FC<SingleFormTemplateExportFloatingPanelProps> = ({
  isOpen,
  onClose,
  template,
}) => {
  const preloadedTemplates: FormWithSections[] = useMemo(() => {
    if (!template) return [];
    return [
      {
        id: template.id,
        title: template.title,
        description: template.description,
        // `type` não existe em FormTemplate — o adapter/mapper de export
        // nunca lê esse campo, só serve pra satisfazer o shape de FormWithSections.
        type: "single",
        sections: template.sections,
      },
    ];
  }, [template]);

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="sm" hasOverlay overlayDismissible>
      <FloatingPanelHeader title="Exportar template" icon={LuDownload} onClose={onClose} />

      <FloatingPanelContent>
        <TemplateExportDestinationStep
          templateIds={template ? [template.id] : []}
          preloadedTemplates={preloadedTemplates}
          onDone={onClose}
        />
      </FloatingPanelContent>
    </BaseFloatingPanel>
  );
};

export default SingleFormTemplateExportFloatingPanel;
