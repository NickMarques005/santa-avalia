import { AssignedTaskItemData } from "@/shared/types/features/task/task.item.types";

export interface ChecklistTaskCardProps {
    task: AssignedTaskItemData;
    onClick?: (task: AssignedTaskItemData) => void;
}