import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import { FaEarthAmericas, FaGlobe } from "react-icons/fa6";

const visibilityOptions = [
  {
    value: "public",
    label: "Público",
  },
  {
    value: "private",
    label: "Privado",
  },
  {
    value: "unlisted",
    label: "Não listado",
  },
];
const SettingVisibilityGroup: React.FC = () => {
  const { control } = useFormContext();
  return (
    <ContentGroup
      title="Visibilidade do evento"
      groupIcon={<FaEarthAmericas size={18} />}
    >
      <Controller
        control={control}
        name="settings.visibility"
        defaultValue="private"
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
                icon={FaGlobe}
                context="floating-panel"
              />
            }
          />
        )}
      />
    </ContentGroup>
  );
};

export default SettingVisibilityGroup;
