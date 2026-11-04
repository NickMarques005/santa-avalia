import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import { EventSettings } from "@/features/events/types/event.settings.types";
import ReportLogoField from "@/features/reports/components/ReportLogoField/ReportLogoField";
import { appearancePatchFromLogoValue, logoValueFromAppearance } from "@/features/reports/helpers/reportLogo.helpers";
import { DEFAULT_REPORT_PRIMARY_COLOR } from "@/features/reports/components/GenerateReportFloatingPanel/constants/generateReportPanel.constants";
import styles from "../SettingsAtoms.module.scss";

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

// progress/RDN-reports-postevento.md §7 — tema mínimo aplicado por padrão. `null` = voltar ao padrão (o PATCH do
// backend faz merge: omitir a chave não limparia o valor salvo).
export const SettingReportsPrimaryColor: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="reports.appearance.primaryColor"
      render={({ field }) => {
        const color = field.value || DEFAULT_REPORT_PRIMARY_COLOR;
        return (
          <FormControlRow
            id="reports.appearance.primaryColor"
            label="Cor principal"
            description="Cor do cabeçalho e dos destaques dos relatórios (PDF, Word e planilha). Pode ser trocada em cada relatório gerado."
            control={
              <div className={styles.colorControl}>
                <input
                  type="color"
                  className={styles.colorInput}
                  value={color}
                  onChange={(event) => field.onChange(event.target.value)}
                  aria-label="Cor principal dos relatórios"
                />
                <span>{color.toUpperCase()}</span>
                {field.value && (
                  <Button type="button" variant="ghost" scheme="neutral" size="sm" onClick={() => field.onChange(null)}>
                    Usar padrão
                  </Button>
                )}
              </div>
            }
            compact
            hasDivider
          />
        );
      }}
    />
  );
};

export const SettingReportsLogo: React.FC = () => {
  const { control, setValue, watch } = useFormContext<EventSettings>();
  const appearance = watch("reports.appearance");
  return (
    <Controller
      control={control}
      name="reports.appearance.logoImageId"
      render={({ field }) => {
        return (
          <FormControlRow
            id="reports.appearance.logoImageId"
            label="Logo"
            description="Imagem no cabeçalho dos relatórios em PDF e Word. Envie um PNG ou JPG, ou desligue a logo. Sem escolha, vale a logo da Santa Avalia."
            control={
              <ReportLogoField
                value={logoValueFromAppearance({ ...appearance, logoImageId: field.value })}
                inheritLabel="Logo da Santa Avalia"
                onChange={(logo) => {
                  const patch = appearancePatchFromLogoValue(logo, null);
                  field.onChange(patch.logoImageId);
                  setValue("reports.appearance.logoUrl", patch.logoUrl, { shouldDirty: true });
                  setValue("reports.appearance.showLogo", patch.showLogo, { shouldDirty: true });
                }}
              />
            }
          />
        );
      }}
    />
  );
};
