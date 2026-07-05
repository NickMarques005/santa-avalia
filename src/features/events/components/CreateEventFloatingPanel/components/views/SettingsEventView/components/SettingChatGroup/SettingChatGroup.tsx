import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import TextField from "@mui/material/TextField";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import { FaMessage } from "react-icons/fa6";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

const SettingChatGroup: React.FC = () => {
  const { control, watch } = useFormContext<CreateEventFormValues>();
  const chat = watch("settings.chat") || { enabled: false };

  return (
    <ContentGroup
      title="Chat / Comunicação"
      groupIcon={<FaMessage size={18} />}
    >
      {/* Habilitar chat */}
      <Controller
        control={control}
        name="settings.chat.enabled"
        defaultValue={false}
        render={({ field }) => (
          <FormControlRow
            id="settings.chat.enabled"
            label="Habilitar chat"
            description="Ativa o canal de comunicação interno do evento."
            control={
              <MuiSwitchButton
                id="settings.chat.enabled"
                name="settings.chat.enabled"
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                aria-label="Habilitar chat"
              />
            }
            hasDivider
          />
        )}
      />

      {/* Retenção de mensagens */}
      <Controller
        control={control}
        name="settings.chat.retentionDays"
        defaultValue={null}
        render={({ field }) => (
          <FormControlRow
            id="settings.chat.retentionDays"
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
                disabled={!chat.enabled}
                inputProps={{ min: 0 }}
                style={{ width: 140 }}
                aria-label="Retenção de mensagens em dias"
              />
            }
            compact
          />
        )}
      />
    </ContentGroup>
  );
};

export default SettingChatGroup;
