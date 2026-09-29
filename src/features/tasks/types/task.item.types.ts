import { ManualTaskStatus, TaskPriority } from "./task.types";

/**
 * Projeção leve de AppTask para exibição no dashboard.
 *
 * Retornada por GET /tasks/assigned — o backend projeta só os
 * campos necessários para ChecklistSection e TaskProgressCard,
 * sem expor checklist interna, meta, tags ou related completo.
 *
 * `completed` é derivado: status === "done" || status === "cancelled"
 * O backend já envia esse booleano calculado para o frontend não
 * precisar replicar essa lógica.
 */
export interface AssignedTaskItemData {
    id: string;
    title: string;
    dueDate?: string | null;     // ISO 8601 — para exibir prazo no item
    priority: TaskPriority;
    status: ManualTaskStatus;
    completed: boolean;          // derivado pelo backend: done | cancelled
}