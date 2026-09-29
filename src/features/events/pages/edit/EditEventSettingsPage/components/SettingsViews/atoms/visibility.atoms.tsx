import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { EventSettings } from "@/features/events/types/event.settings.types";
import { FaGlobe } from "react-icons/fa6";

const visibilityOptions = [
  { value: "public", label: "Público" },
  { value: "internal", label: "Interno" },
  { value: "private", label: "Privado" },
  { value: "unlisted", label: "Não listado" },
];

export const SettingVisibility: React.FC = () => {
  const { control } = useFormContext<EventSettings>();

  return (
    <Controller
      control={control}
      name="visibility"
      render={({ field }) => (
        <FormControlRow
          id="visibility"
          label="Visibilidade"
          description={
            <>
              Controla quem pode ver o evento:
              <br />
              <strong>Público</strong> — qualquer pessoa;{" "}
              <strong>Interno</strong> — somente usuários autenticados da plataforma;{" "}
              <strong>Privado</strong> — somente membros convidados;{" "}
              <strong>Não listado</strong> — acessível apenas por link.
            </>
          }
          control={
            <SelectDropdown
              options={visibilityOptions}
              selected={field.value}
              onChange={(val) => field.onChange(val)}
              placeholder="Selecione a visibilidade"
              labelText="Visibilidade"
              icon={FaGlobe}
              context="floating-panel"
            />
          }
          compact
        />
      )}
    />
  );
};
