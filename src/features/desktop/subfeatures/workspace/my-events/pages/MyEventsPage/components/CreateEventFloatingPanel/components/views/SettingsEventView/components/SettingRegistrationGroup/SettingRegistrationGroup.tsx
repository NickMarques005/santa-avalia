import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import TextField from "@mui/material/TextField";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import { FaUsers } from "react-icons/fa6";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

const SettingRegistrationGroup: React.FC = () => {
  const { control, watch } = useFormContext<CreateEventFormValues>();
  const reg = watch("settings.registration") || { enabled: false };

  return (
    <ContentGroup
      title="Inscrições / Participantes"
      groupIcon={<FaUsers size={18} />}
    >
      {/* Habilitar inscrições */}
      <Controller
        control={control}
        name="settings.registration.enabled"
        defaultValue={false}
        render={({ field }) => (
          <FormControlRow
            id="settings.registration.enabled"
            label="Habilitar inscrições"
            description="Permitir que usuários solicitem entrada no evento (entrada voluntária)."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                aria-label="Habilitar inscrições"
              />
            }
            hasDivider
          />
        )}
      />

      {/* Exigir aprovação */}
      <Controller
        control={control}
        name="settings.registration.requireApproval"
        defaultValue={true}
        render={({ field }) => (
          <FormControlRow
            id="settings.registration.requireApproval"
            label="Exigir aprovação"
            description="Novas solicitações ficam pendentes até um gerente/administrador aprovar."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                disabled={!reg.enabled}
                aria-label="Exigir aprovação para inscrições"
              />
            }
            compact
          />
        )}
      />

      {/* Vagas máximas */}
      <Controller
        control={control}
        name="settings.registration.maxParticipants"
        defaultValue={null}
        render={({ field }) => (
          <FormControlRow
            id="settings.registration.maxParticipants"
            label="Vagas máximas"
            description="Limite de membros que podem ser aceitos. Deixe em branco para sem limite."
            control={
              <TextField
                value={field.value ?? ""}
                onChange={(e) =>
                  field.onChange(e.target.value ? Number(e.target.value) : null)
                }
                type="number"
                size="small"
                placeholder="Ex.: 200"
                disabled={!reg.enabled}
                slotProps={{
                  input: { minRows: 1 },
                }}
                style={{ width: 140 }}
                aria-label="Vagas máximas"
              />
            }
            compact
          />
        )}
      />

      {/* Prazo de inscrição */}
      <Controller
        control={control}
        name="settings.registration.registrationDeadline"
        defaultValue={null}
        render={({ field }) => (
          <FormControlRow
            id="settings.registration.registrationDeadline"
            label="Prazo de inscrição"
            description="Data limite para submissão de solicitações. Deixe em branco para sem prazo."
            control={
              <TextField
                value={field.value ?? ""}
                onChange={(e) => field.onChange(e.target.value || null)}
                type="date"
                size="small"
                disabled={!reg.enabled}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
                style={{ width: 200 }}
                aria-label="Prazo de inscrição"
              />
            }
            compact
          />
        )}
      />
    </ContentGroup>
  );
};

export default SettingRegistrationGroup;
