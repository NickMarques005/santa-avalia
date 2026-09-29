import React, { useMemo } from "react";
import { LuDownload } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import ExportDestinationStep from "../FormExportSelectionFloatingPanel/components/ExportDestinationStep";
import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";
import { SingleFormExportFloatingPanelProps } from "./types";

const SingleFormExportFloatingPanel: React.FC<SingleFormExportFloatingPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const formData = useFormBuilderStore((s) => s.formData);
  const liveSections = useFormBuilderStore((s) => s.sections.sections);

  const preloadedForms: FormWithSections[] = useMemo(() => {
    if (!formData) return [];
    return [
      {
        id: formData.id,
        title: formData.title,
        description: formData.description,
        type: formData.type,
        sections: liveSections,
        header: formData.header,
      },
    ];
  }, [formData, liveSections]);

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="sm" hasOverlay overlayDismissible>
      <FloatingPanelHeader title="Exportar formulário" icon={LuDownload} onClose={onClose} />

      <FloatingPanelContent>
        <ExportDestinationStep
          formIds={formData ? [formData.id] : []}
          preloadedForms={preloadedForms}
          onDone={onClose}
        />
      </FloatingPanelContent>
    </BaseFloatingPanel>
  );
};

export default SingleFormExportFloatingPanel;
