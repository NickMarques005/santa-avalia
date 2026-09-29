import React, { useState } from "react";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { FcGraduationCap } from "react-icons/fc";
import { EventDisciplineSectionProps } from "./types";
import { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import DisciplineInput from "./components/DisciplineInput";
import styles from "./EventDisciplineSection.module.scss";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import DisciplinePillsList from "../DisciplinePillsList";
import EmptyDisciplineFallback from "./components/EmptyDisciplineFallback";

const EventDisciplineSection: React.FC<EventDisciplineSectionProps> = ({
  fields = [],
  append,
  remove,
}) => {
  const [staged, setStaged] = useState<string[]>([]);
  const eventDisciplinesId = "event_disciplines";

  const handleStagedAdd = (name: string) => {
    const t = name.trim();
    if (!t) return;
    if (staged.includes(t)) return;
    setStaged((s) => [...s, t]);
  };
  const handleStagedRemove = (idx: number) =>
    setStaged((s) => s.filter((_, i) => i !== idx));

  const commitStagedToFieldArray = () => {
    const existingNames = new Set(fields.map((d) => d.name.toLowerCase()));
    const toAppend = staged.filter((s) => !existingNames.has(s.toLowerCase()));
    toAppend.forEach((name) => append({ id: generateFakeId(), name }));
    setStaged([]);
  };

  const handleRemoveDiscipline = (d: DisciplineItem) => {
    if (typeof remove === "function") remove(d.id);
  };

  return (
    <ContentSection
      title="Disciplinas"
      description="Defina as disciplinas que farão parte deste evento. Aqui você pode incluir novas disciplinas manualmente ou gerenciá-las conforme a necessidade."
    >
      <ContentGroup
        htmlFor={eventDisciplinesId}
        label="Disciplinas vinculadas"
        groupIcon={<FcGraduationCap size={26} />}
      >
        <div className={styles.groupContainer}>
          <DisciplineInput
            id={eventDisciplinesId}
            staged={staged}
            onAddStaged={handleStagedAdd}
            onRemoveStaged={handleStagedRemove}
            onCommit={commitStagedToFieldArray}
            maxTagLength={60}
          />

          {fields.length === 0 ? (
            <EmptyDisciplineFallback />
          ) : (
            <DisciplinePillsList
              disciplines={fields}
              onRemove={handleRemoveDiscipline}
            />
          )}
        </div>
      </ContentGroup>
    </ContentSection>
  );
};

export default EventDisciplineSection;
