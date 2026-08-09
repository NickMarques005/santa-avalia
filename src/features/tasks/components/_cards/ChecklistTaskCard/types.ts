import { AssignedTaskItemData } from "@/features/tasks/types/task.item.types";

export interface ChecklistTaskCardProps {
    task: AssignedTaskItemData;
    onClick?: (task: AssignedTaskItemData) => void;
}