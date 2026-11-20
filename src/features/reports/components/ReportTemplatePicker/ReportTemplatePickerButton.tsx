import React, { useState } from "react";
import { LuLibrary } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import type { ReportContext } from "@/features/reports/types/report.types";
import ReportTemplatePickerPanel from "./ReportTemplatePickerPanel";

interface ReportTemplatePickerButtonProps {
  context: ReportContext;
  onSelect: (preset: ReportPreset) => void;
  label?: string;
  disabled?: boolean;
}

// Botão + painel de escolha de modelo — dono do estado de abertura, para as telas só passarem `onSelect`.
const ReportTemplatePickerButton: React.FC<ReportTemplatePickerButtonProps> = ({
  context,
  onSelect,
  label = "Ver todos os modelos",
  disabled,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button scheme="neutral" variant="outline" size="sm" leftIcon={LuLibrary} disabled={disabled} onClick={() => setIsOpen(true)}>
        {label}
      </Button>
      <ReportTemplatePickerPanel
        isOpen={isOpen}
        context={context}
        onClose={() => setIsOpen(false)}
        onConfirm={(preset) => {
          setIsOpen(false);
          onSelect(preset);
        }}
      />
    </>
  );
};

export default ReportTemplatePickerButton;
