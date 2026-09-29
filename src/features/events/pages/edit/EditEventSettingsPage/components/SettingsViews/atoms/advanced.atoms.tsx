import React from "react";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import Button from "@/shared/components/controls/toggle/button/Button";

// Exportar Dados
interface SettingAdvancedExportDataProps {
  onExport?: () => void;
}

export const SettingAdvancedExportData: React.FC<
  SettingAdvancedExportDataProps
> = ({ onExport }) => (
  <FormControlRow
    id="advanced.exportData"
    label="Exportar dados do evento"
    description="Gera um arquivo ZIP com todas as respostas, projetos e formulários do evento em formato JSON/CSV."
    control={
      <Button
        variant="outline"
        scheme="neutral"
        size="sm"
        onClick={onExport}
        aria-label="Exportar dados do evento"
      >
        Exportar
      </Button>
    }
    compact
  />
);
