import React, { useEffect } from "react";
import { Controller, useFormContext, useFieldArray } from "react-hook-form";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import FormViewContainer from "@/shared/components/composition/container/FormViewContainer";
import styles from "./ProjectsEventView.module.scss";
import SimpleProjectCard from "./components/SimpleProjectCard";
import AddProjectCard from "./components/AddProjectCard";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import { FcIdea } from "react-icons/fc";

import { CreateEventFormValues } from "@/features/events/constants/createEventSchema";
import { SimpleProjectCreate } from "@/features/events/constants/projectLayerSchema";

const ProjectsEventView: React.FC = () => {
  const { control } = useFormContext<CreateEventFormValues>();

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
    <FormViewContainer stretch>
      <CustomWrapper>
        <ContentSection
          title="Projetos"
          description="Cadastre os projetos que serão avaliados neste evento. Os detalhes completos e vínculos podem ser configurados posteriormente."
        >
          <ContentGroup
            htmlFor="projects"
            label="Projetos do evento"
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
                    <Controller
                      control={control}
                      name={`projects.${index}.leaderName`}
                      defaultValue={field.leaderName ?? ""}
                      render={({ field: leader }) => (
                        <SimpleProjectCard
                          id={field.tempId}
                          name={f.value}
                          leaderName={leader.value}
                          onChange={(val) => f.onChange(val)}
                          onLeaderChange={(val) => leader.onChange(val)}
                          onRemove={() => remove(index)}
                        />
                      )}
                    />
                  )}
                />
              ))}

              <AddProjectCard onAdd={handleAdd} />
            </div>
          </ContentGroup>
        </ContentSection>
      </CustomWrapper>
    </FormViewContainer>
  );
};

export default ProjectsEventView;
