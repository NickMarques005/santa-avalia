import React, { useEffect } from "react";
import { Controller, useFormContext, useFieldArray } from "react-hook-form";
import FormSection from "@/shared/components/form/FormSection";
import FormGroup from "@/shared/components/form/FormGroup";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import styles from "./ProjectsEventView.module.scss";
import SimpleProjectCard from "./components/cards/SimpleProjectCard";
import AddProjectCard from "./components/cards/AddProjectCard";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import { FcIdea } from "react-icons/fc";

import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { SimpleProjectCreate } from "@/shared/constants/validations/event/create/layers/projectLayerSchema";

const ProjectsEventView: React.FC = () => {
  const { control } = useFormContext<CreateEventFormValues>();

  // aqui está o pulo do gato: tipagem vem do CreateEventFormValues
  const { fields, append, remove, replace } = useFieldArray<
    CreateEventFormValues,
    "projects",
    "tempId"
  >({
    control,
    name: "projects",
  });

  useEffect(() => {
    if (!fields.length) {
      replace([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAdd = () => {
    const nextIndex = fields.length + 1;
    const newProject: SimpleProjectCreate = {
      tempId: generateFakeId(),
      name: `Projeto ${nextIndex}`,
    };
    append(newProject);
  };

  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <FormCustomWrapper>
          <FormSection
            title="Projetos"
            description="Adicione rapidamente projetos relacionados ao evento. Você poderá editar e vincular projetos completos depois."
          >
            <FormGroup
              htmlFor="projects"
              label="Projetos ligados"
              groupIcon={<FcIdea size={28} />}
            >
              <div className={styles.grid}>
                {fields.map((field, index) => (
                  <Controller
                    key={field.tempId}
                    control={control}
                    name={`projects.${index}.name`}
                    defaultValue={field.name}
                    render={({ field: f }) => (
                      <SimpleProjectCard
                        id={field.tempId}
                        name={f.value}
                        onChange={(val) => f.onChange(val)}
                        onRemove={() => remove(index)}
                      />
                    )}
                  />
                ))}

                <AddProjectCard onAdd={handleAdd} />
              </div>
            </FormGroup>
          </FormSection>
        </FormCustomWrapper>
      </div>
    </div>
  );
};

export default ProjectsEventView;