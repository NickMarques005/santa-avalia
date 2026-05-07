import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";
import styles from "../SettingsViews.module.scss";
import { FaGlobe } from "react-icons/fa6";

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

const SettingsVisibilityView: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <div className={styles.viewContent}>
      <Controller
        control={control}
        name="visibility"
        defaultValue="public"
        render={({ field }) => (
          <FormControlRow
            id="visibility"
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
            compact
          />
        )}
      />
    </div>
  );
};

export default SettingsVisibilityView;
