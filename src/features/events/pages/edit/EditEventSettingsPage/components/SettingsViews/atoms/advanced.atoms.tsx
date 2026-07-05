import React, { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";
import Button from "@/shared/components/controls/toggle/button/Button";

// Congelar Evento
export const SettingAdvancedFreezeEvent: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="advanced.frozen"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="advanced.frozen"
          label="Congelar evento"
          description="Impede qualquer edição no evento (formulários, projetos, configurações) sem arquivá-lo. Útil durante a execução do evento."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Congelar evento"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

// Duplicar Evento
interface SettingAdvancedDuplicateEventProps {
  onDuplicate?: () => void;
}

export const SettingAdvancedDuplicateEvent: React.FC<
  SettingAdvancedDuplicateEventProps
> = ({ onDuplicate }) => (
  <FormControlRow
    id="advanced.duplicate"
    label="Duplicar evento"
    description="Cria uma cópia do evento com os mesmos formulários e configurações, sem os dados de avaliação."
    control={
      <Button
        variant="outline"
        scheme="neutral"
        size="sm"
        onClick={onDuplicate}
        aria-label="Duplicar evento"
      >
        Duplicar
      </Button>
    }
    compact
    hasDivider
  />
);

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
    hasDivider
  />
);

// Arquivar Evento
interface SettingAdvancedArchiveEventProps {
  onArchive?: () => void;
}

export const SettingAdvancedArchiveEvent: React.FC<
  SettingAdvancedArchiveEventProps
> = ({ onArchive }) => (
  <FormControlRow
    id="advanced.archive"
    label="Arquivar evento"
    description="Torna o evento somente leitura e o remove da lista de ativos. Pode ser reativado posteriormente."
    control={
      <Button
        variant="outline"
        scheme="danger"
        size="sm"
        onClick={onArchive}
        aria-label="Arquivar evento"
      >
        Arquivar
      </Button>
    }
    compact
    hasDivider
  />
);

// Excluir Evento
interface SettingAdvancedDeleteEventProps {
  onDelete?: () => void;
}

export const SettingAdvancedDeleteEvent: React.FC<
  SettingAdvancedDeleteEventProps
> = ({ onDelete }) => {
  const [confirmed, setConfirmed] = useState(false);

  const handleClick = () => {
    if (!confirmed) {
      setConfirmed(true);
      return;
    }
    onDelete?.();
  };

  const handleCancel = () => setConfirmed(false);

  return (
    <FormControlRow
      id="advanced.delete"
      label="Excluir evento"
      description="Remove permanentemente o evento e todos os seus dados. Esta ação não pode ser desfeita."
      control={
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem"
        }}>
          {confirmed && (
            <Button
              variant="ghost"
              scheme="neutral"
              size="sm"
              onClick={handleCancel}
              aria-label="Cancelar exclusão"
            >
              Cancelar
            </Button>
          )}
          <Button
            variant={confirmed ? "filled" : "outline"}
            scheme="danger"
            size="sm"
            onClick={handleClick}
            aria-label="Excluir evento"
          >
            {confirmed ? "Confirmar exclusão" : "Excluir"}
          </Button>
        </div>
      }
      compact
    />
  );
};
