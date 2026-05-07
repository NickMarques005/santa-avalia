import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import TextField from "@mui/material/TextField";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";
import styles from "../SettingsViews.module.scss";

const SettingsChatView: React.FC = () => {
  const { control, watch } = useFormContext<FullEventSettingsSchemaType>();
  const chatEnabled = watch("chat.enabled") || false;

  return (
    <div className={styles.viewContent}>
      <Controller
        control={control}
        name="chat.enabled"
        defaultValue={false}
        render={({ field }) => (
          <FormControlRow
            id="chat.enabled"
            label="Habilitar chat"
            description="Ativa o canal de comunicação interno do evento."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                aria-label="Habilitar chat"
              />
            }
            compact
            hasDivider
          />
        )}
      />

      <Controller
        control={control}
        name="chat.moderationEnabled"
        defaultValue={false}
        render={({ field }) => (
          <FormControlRow
            id="chat.moderationEnabled"
            label="Moderação de mensagens"
            description="Permite moderadores revisarem mensagens antes de serem publicadas."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                disabled={!chatEnabled}
                aria-label="Habilitar moderação do chat"
              />
            }
            compact
            hasDivider
          />
        )}
      />

      <Controller
        control={control}
        name="chat.retentionDays"
        defaultValue={null}
        render={({ field }) => (
          <FormControlRow
            id="chat.retentionDays"
            label="Retenção (dias)"
            description="Número de dias para armazenar mensagens. Deixe em branco para retenção indefinida."
            control={
              <TextField
                value={field.value ?? ""}
                onChange={(e) =>
                  field.onChange(e.target.value ? Number(e.target.value) : null)
                }
                type="number"
                size="small"
                placeholder="Ex.: 30"
                disabled={!chatEnabled}
                inputProps={{ min: 0 }}
                style={{ width: 140 }}
                aria-label="Retenção de mensagens em dias"
              />
            }
            compact
          />
        )}
      />
    </div>
  );
};

export default SettingsChatView;
