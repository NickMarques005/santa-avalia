import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormGroup from "@/shared/components/form/FormGroup";
import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import FormControlRow from "@/shared/components/form/FormControlRow";
import { FaEarthAmericas } from "react-icons/fa6";

const visibilityOptions = [
  { value: "public", label: "Público" },
  { value: "private", label: "Privado" },
  { value: "unlisted", label: "Não listado" },
];

const SettingVisibilityGroup: React.FC = () => {
  const { control } = useFormContext();

  return (
    <FormGroup
      title="Visibilidade do evento"
      groupIcon={<FaEarthAmericas size={18} />}
    >
      <Controller
        control={control}
        name="settings.visibility"
        defaultValue="public"
        render={({ field }) => (
          <FormControlRow
            id="settings.visibility"
            label="Visibilidade"
            description={
              <>
                Controla quem pode ver o evento:
                <br />
                <strong>Público</strong> — qualquer pessoa;{" "}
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
                iconName="FaGlobe"
                context="floating-panel"
              />
            }
          />
        )}
      />
    </FormGroup>
  );
};

export default SettingVisibilityGroup;