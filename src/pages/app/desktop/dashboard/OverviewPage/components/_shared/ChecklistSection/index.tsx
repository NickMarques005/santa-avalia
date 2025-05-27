import React from "react";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./checklistSection.module.css";
import { CheckListTask } from "@/types/features/checklist/ChecklistTypes";

interface ChecklistSectionProps {
    tasks: CheckListTask[];
}

const ChecklistSection: React.FC<ChecklistSectionProps> = ({ tasks }) => {
    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Minha Checklist</h3>
            <ul className={styles.list}>
                {tasks.map(task => (
                    <li key={task._id} className={styles.item}>
                        <BaseIcon
                            name={task.completed ? "FaRegCircleCheck" : "FaRegCircle"}
                            size={20}
                            color={task.completed ? "#60dd6f" : "#ccc"}
                        />
                        <span className={task.completed ? styles.done : ""}>
                            {task.label}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ChecklistSection;