import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import styles from "./DisciplinesEventView.module.scss";
import TemplateSection from "./components/TemplateSection";
import EventDisciplineSection from "./components/EventDisciplineSection";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import useTemplateDisciplinesForEventCreation from "./hooks/useTemplateDisciplinesForEventCreation";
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
  const { handleAddTemplatesToEvent, handleRemoveDiscipline } = useTemplateDisciplineHandling({ fields: fields, remove, append });
  const {
    templates,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useTemplateDisciplinesForEventCreation({ limit: 20, debounceMs: 600 });
  
  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <FormCustomWrapper>
          <TemplateSection
            templates={templates}
            onAddTemplates={handleAddTemplatesToEvent}
            existingNames={fields.map((field) => field.name)}
            initialLoading={isLoading && templates.length === 0}
            reloadLoading={isLoading && templates.length > 0}
            paginatedLoading={isFetchingNextPage}
            loadMore={() => fetchNextPage?.()}
            hasMore={!!hasNextPage}
            isLoadingMore={isFetchingNextPage}
          />
        </FormCustomWrapper>

        <FormCustomWrapper>
          <EventDisciplineSection
            fields={fields}
            append={append}
            remove={handleRemoveDiscipline}
          />
        </FormCustomWrapper>
      </div>
    </div>
  );
};

export default DisciplinesEventView;