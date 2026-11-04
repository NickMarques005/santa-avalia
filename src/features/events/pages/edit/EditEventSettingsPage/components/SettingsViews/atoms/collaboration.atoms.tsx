import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import { EventSettings } from "@/features/events/types/event.settings.types";
import styles from "../SettingsAtoms.module.scss";

const PRESENCE_SURFACES = [
  { key: "live", label: "Evento em andamento" },
  { key: "edit", label: "Edição do evento" },
  { key: "formBuilder", label: "Form builder" },
] as const;

// Só esconde/para de publicar a presença social. O acompanhamento dos avaliadores no evento em andamento
// (online/ausente, ativos agora) é monitoramento da organização e não depende disto.
export const SettingCollaborationPresence: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <FormControlRow
      id="collaboration.presence"
      label="Presença online"
      description="Escolha onde mostrar quem está online e quem está editando. Desligar na edição ou no form builder também remove os avisos de “alguém está editando”."
      control={
        <div className={styles.presenceGrid}>
          {PRESENCE_SURFACES.map(({ key, label }) => (
            <Controller
              key={key}
              control={control}
              name={`collaboration.presence.${key}`}
              defaultValue
              render={({ field }) => (
                <div className={styles.presenceCell}>
                  <span className={styles.presenceLabel}>{label}</span>
                  <DefaultCheckbox
                    checked={field.value !== false}
                    onChange={field.onChange}
                    color="#000"
                    size={24}
                    ariaLabel={`Presença online — ${label}`}
                  />
                </div>
              )}
            />
          ))}
        </div>
      }
      compact
    />
  );
};
