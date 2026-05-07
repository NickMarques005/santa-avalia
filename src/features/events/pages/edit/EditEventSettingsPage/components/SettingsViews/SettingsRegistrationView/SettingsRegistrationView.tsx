import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";
import styles from "../SettingsViews.module.scss";

const SettingsRegistrationView: React.FC = () => {
  const { control, watch } = useFormContext<FullEventSettingsSchemaType>();
  const registrationEnabled = watch("registration.enabled") || false;

  return (
    <div className={styles.viewContent}>
      <Controller
        control={control}
        name="registration.enabled"
        defaultValue={false}
        render={({ field }) => (
          <FormControlRow
            id="registration.enabled"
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
            compact
            hasDivider
          />
        )}
      />

      <Controller
        control={control}
        name="registration.requireApproval"
        defaultValue={true}
        render={({ field }) => (
          <FormControlRow
            id="registration.requireApproval"
            label="Exigir aprovação"
            description="Novas solicitações ficam pendentes até um gerente/administrador aprovar."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                disabled={!registrationEnabled}
                aria-label="Exigir aprovação para inscrições"
              />
            }
            compact
            hasDivider
          />
        )}
      />

      <Controller
        control={control}
        name="registration.maxParticipants"
        defaultValue={null}
        render={({ field }) => (
          <FormControlRow
            id="registration.maxParticipants"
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
                disabled={!registrationEnabled}
                inputProps={{ min: 1 }}
                style={{ width: 140 }}
                aria-label="Vagas máximas"
              />
            }
            compact
            hasDivider
          />
        )}
      />

      <Controller
        control={control}
        name="registration.registrationDeadline"
        defaultValue={null}
        render={({ field }) => (
          <FormControlRow
            id="registration.registrationDeadline"
            label="Prazo de inscrição"
            description="Data limite para submissão de solicitações. Deixe em branco para sem prazo."
            control={
              <TextField
                value={field.value ?? ""}
                onChange={(e) => field.onChange(e.target.value || null)}
                type="date"
                size="small"
                disabled={!registrationEnabled}
                InputLabelProps={{ shrink: true }}
                style={{ width: 200 }}
                aria-label="Prazo de inscrição"
              />
            }
            compact
          />
        )}
      />
    </div>
  );
};

export default SettingsRegistrationView;
