import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import FormViewContainer from "@/shared/components/composition/container/FormViewContainer";
import DisciplineTemplatePicker from "@/features/templates/components/DisciplineTemplatePicker";
import EventDisciplineSection from "./components/EventDisciplineSection";
import { CreateEventFormValues } from "@/features/events/constants/createEventSchema";
import { useTemplateDisciplineHandling } from "./hooks/useTemplateDisciplineHandling";

const DisciplinesEventView: React.FC = () => {
  const { control } = useFormContext<CreateEventFormValues>();

  const { fields, append, remove } = useFieldArray<
    CreateEventFormValues,
    "disciplines",
    "id"
  >({
    control,
    name: "disciplines",
  });
  const { handleAddTemplatesToEvent, handleRemoveDiscipline } =
    useTemplateDisciplineHandling({ fields: fields, remove, append });

  return (
    <FormViewContainer stretch>
      <CustomWrapper>
        <DisciplineTemplatePicker
          onAddTemplates={handleAddTemplatesToEvent}
          existingNames={fields.map((field) => field.name)}
        />
      </CustomWrapper>

      <CustomWrapper>
        <EventDisciplineSection
          fields={fields}
          append={append}
          remove={handleRemoveDiscipline}
        />
      </CustomWrapper>
    </FormViewContainer>
  );
};

export default DisciplinesEventView;
