import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { EventSettings } from "@/features/events/types/event.settings.types";

// progress/RDN-reports-postevento.md §5.1 — geração restrita: avaliador sem
// `canGenerateReports` ainda pode gerar seu próprio relatório "evaluation".
export const SettingReportsAllowEvaluatorSelfReports: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="reports.allowEvaluatorSelfReports"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="reports.allowEvaluatorSelfReports"
          label="Avaliadores podem gerar o próprio relatório"
          description="Sem a permissão 'Gerar relatórios', avaliadores ainda podem gerar (efêmero, sem agendar ou compartilhar) o relatório das próprias avaliações."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Avaliadores podem gerar o próprio relatório"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

// progress/RDN-reports-postevento.md §7 — tema mínimo aplicado por padrão.
export const SettingReportsPrimaryColor: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="reports.appearance.primaryColor"
      defaultValue=""
      render={({ field }) => (
        <FormControlRow
          id="reports.appearance.primaryColor"
          label="Cor principal"
          description="Aplicada em cabeçalhos e destaques dos relatórios gerados (PDF integral, XLSX só cabeçalhos)."
          control={
            <TextField
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value)}
              type="text"
              size="small"
              placeholder="#E22948"
              style={{ width: 140 }}
              aria-label="Cor principal dos relatórios"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingReportsLogoUrl: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="reports.appearance.logoUrl"
      defaultValue=""
      render={({ field }) => (
        <FormControlRow
          id="reports.appearance.logoUrl"
          label="Logo"
          description="URL da imagem usada no cabeçalho dos relatórios em PDF."
          control={
            <TextField
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value)}
              type="text"
              size="small"
              placeholder="https://..."
              style={{ width: 260 }}
              aria-label="URL do logo dos relatórios"
            />
          }
          compact
        />
      )}
    />
  );
};
