import React from "react";
import { useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import SettingsCheckboxMatrix from "@/shared/components/composition/settings/SettingsCheckboxMatrix";
import { EventSettings } from "@/features/events/types/event.settings.types";

const PRESENCE_SURFACES = [
  { key: "live", title: "Evento em andamento", description: "Quem está acompanhando o evento agora." },
  { key: "edit", title: "Edição do evento", description: "Quem está editando e os avisos de “alguém está editando”." },
  { key: "formBuilder", title: "Form builder", description: "Quem está montando os formulários e os avisos de edição." },
] as const;

const PRESENCE_COLUMNS = [{ key: "on", label: "Mostrar" }];

// Só esconde/para de publicar a presença social. O acompanhamento dos avaliadores no evento em andamento
// (online/ausente, ativos agora) é monitoramento da organização e não depende disto.
export const SettingCollaborationPresence: React.FC = () => {
  const { watch, setValue } = useFormContext<EventSettings>();
  const presence = watch("collaboration.presence");

  return (
    <FormControlRow
      id="collaboration.presence"
      label="Presença online"
      description="Escolha onde mostrar quem está online e quem está editando."
      control={
        <SettingsCheckboxMatrix
          columns={PRESENCE_COLUMNS}
          ariaLabel="Presença online"
          rows={PRESENCE_SURFACES.map(({ key, title, description }) => ({
            key,
            title,
            description,
            cells: {
              on: {
                checked: presence?.[key] !== false,
                onChange: (checked) => setValue(`collaboration.presence.${key}`, checked, { shouldDirty: true }),
              },
            },
          }))}
        />
      }
      compact
      stacked
    />
  );
};
