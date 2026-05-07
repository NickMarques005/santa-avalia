import React from "react";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./ChecklistSection.module.scss";
import { ChecklistSectionProps } from "./types";
import ChecklistTaskCard from "@/shared/components/display/card/task/ChecklistTaskCard";

const ChecklistSection: React.FC<ChecklistSectionProps> = ({ tasks }) => {
    const done = tasks.filter((t) => t.completed).length;

    return (
        <HomeCardSection
            header={{
                title: "Minha Checklist",
                actionSlot: (
                    <span className={styles.counter}>{done}/{tasks.length}</span>
                ),
            }}
            className={styles.card}
        >
            <ul className={styles.list}>
                {tasks.map((task, index) => (
                    <ChecklistTaskCard
                        key={index}
                        task={task}
                        onClick={() => {}}
                    />
                ))}
            </ul>
        </HomeCardSection>
    );
};

export default ChecklistSection;