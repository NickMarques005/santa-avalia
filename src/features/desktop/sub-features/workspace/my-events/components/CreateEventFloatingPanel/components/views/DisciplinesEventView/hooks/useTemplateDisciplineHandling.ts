import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { DisciplineCreate } from "@/shared/constants/validations/event/create/layers/disciplineLayerSchema";
import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import { FieldArrayWithId, UseFieldArrayAppend, UseFieldArrayRemove } from "react-hook-form";

type DisciplineField = FieldArrayWithId<CreateEventFormValues, "disciplines", "id">;

interface UseTemplateDisciplinesHandlingArgs {
  fields: DisciplineField[];
  remove: UseFieldArrayRemove;
  append: UseFieldArrayAppend<CreateEventFormValues>;
}

export const useTemplateDisciplineHandling = ({
  fields,
  remove,
  append,
}: UseTemplateDisciplinesHandlingArgs) => {
  const handleAddTemplatesToEvent = (templates: TemplateDiscipline[]) => {
    const existingNames = new Set(
      fields.map((field) => (field.name || "").toLowerCase())
    );

    templates.forEach((template) => {
      if (!existingNames.has((template.name || "").toLowerCase())) {
        const newDiscipline: DisciplineCreate = {
          id: generateFakeId(),
          name: template.name,
          description: template.description,
          isTemplate: true,
        };
        append(newDiscipline);
      }
    });
  };

  const handleRemoveDiscipline = (id: string) => {
    const idx = fields.findIndex((field) => field.id === id);
    if (idx >= 0) remove(idx);
  };

  return {
    handleAddTemplatesToEvent,
    handleRemoveDiscipline,
  };
};
