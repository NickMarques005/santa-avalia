import { AssignedTaskItemData } from "@/features/tasks/types/task.item.types";

export interface ChecklistSectionProps {
    tasks: AssignedTaskItemData[];
    isLoading?: boolean;
    /** As tarefas são as últimas concluídas (nada aberto nem concluído no período). */
    allDone?: boolean;
}