import React, { useState } from "react";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import FormSection from "@/shared/components/form/FormSection";
import FormGroup from "@/shared/components/form/FormGroup";
import { FcGraduationCap } from "react-icons/fc";
import EmptyDisciplineTemplateFallback from "@/features/desktop/sub-features/library/templates/pages/DisciplineTemplatesPage/components/fallback/EmptyDisciplineTemplateFallback";
import { EventDisciplineSectionProps } from "./types";
import { Discipline } from "@/shared/types/features/discipline/discipline.types";
import DisciplineInput from "./components/DisciplineInput";
import DisciplinePillsList from "./components/DisciplinePillsList";
import styles from "./EventDisciplineSection.module.scss";

const EventDisciplineSection: React.FC<EventDisciplineSectionProps> = ({ fields = [], append, remove }) => {
    const [staged, setStaged] = useState<string[]>([]);
    const eventDisciplinesId = "event_disciplines";

    const handleStagedAdd = (name: string) => {
        const t = name.trim();
        if (!t) return;
        if (staged.includes(t)) return;
        setStaged((s) => [...s, t]);
    };
    const handleStagedRemove = (idx: number) => setStaged((s) => s.filter((_, i) => i !== idx));

    const commitStagedToFieldArray = () => {
        const existingNames = new Set(fields.map((d) => d.name.toLowerCase()));
        const toAppend = staged.filter((s) => !existingNames.has(s.toLowerCase()));
        toAppend.forEach((name) => append({ id: generateFakeId(), name }));
        setStaged([]);
    };

    const handleRemoveDiscipline = (d: Discipline) => {
        if (typeof remove === "function") remove(d.id);
    };

    return (
        <FormSection
            title="Disciplinas"
            description="Defina as disciplinas que farão parte deste evento. Aqui você pode incluir novas disciplinas manualmente ou gerenciá-las conforme a necessidade."
        >
            <FormGroup htmlFor={eventDisciplinesId} label="Disciplinas vinculadas" groupIcon={<FcGraduationCap size={26} />}>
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
                        <EmptyDisciplineTemplateFallback />
                    ) : (
                        <DisciplinePillsList
                            disciplines={fields}
                            onRemove={handleRemoveDiscipline}
                        />
                    )}
                </div>
            </FormGroup>
        </FormSection>
    );
};

export default EventDisciplineSection;