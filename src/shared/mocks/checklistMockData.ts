import { CheckListTask } from "@/shared/types/features/checklist/checklist.types";

export const mockChecklistTasks: CheckListTask[] = [
  { id: "t1", label: "Avaliar Projeto A", completed: true },
  { id: "t2", label: "Avaliar Projeto B", completed: false },
  { id: "t3", label: "Revisar formulário do Evento X", completed: false },
  { id: "t4", label: "Enviar feedback conjunto", completed: true }
];