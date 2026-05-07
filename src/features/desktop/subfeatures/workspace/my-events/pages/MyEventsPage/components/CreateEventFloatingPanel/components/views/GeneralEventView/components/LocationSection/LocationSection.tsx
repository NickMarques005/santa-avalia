import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import Row from "@/shared/components/composition/row/Row";
import { MdLocationOn, MdMeetingRoom } from "react-icons/md";

const LocalSection: React.FC = () => {
  const { control } = useFormContext<CreateEventFormValues>();

  return (
    <ContentSection
      title="Localidade"
      description="Informe o nome do local e o endereço de onde ocorrerá seu evento."
    >
      <Row cols={2}>
        <Controller
          control={control}
          name="locationName"
          render={({ field }) => (
            <FormInputField
              id="locationName"
              autoComplete="organization"
              theme={"form"}
              value={field.value || ""}
              onChange={(e) => field.onChange(e?.target?.value ?? e)}
              placeholder="Ex.: Auditório A"
              showTitle={true}
              title={"Nome do Local"}
              maxWidth={"55%"}
              leftIcon={MdMeetingRoom}
              iconColor="#999"
            />
          )}
        />

        <Controller
          control={control}
          name="address"
          render={({ field }) => (
            <FormInputField
              id="address"
              theme={"form"}
              autoComplete="street-address"
              value={field.value || ""}
              onChange={(e) => field.onChange(e?.target?.value ?? e)}
              placeholder="Rua, número, bairro, cidade"
              showTitle={true}
              title={"Endereço"}
              maxWidth={"25rem"}
              leftIcon={MdLocationOn}
              iconColor="#999"
            />
          )}
        />
      </Row>
    </ContentSection>
  );
};

export default LocalSection;
