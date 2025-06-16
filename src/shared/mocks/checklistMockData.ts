import { CheckListTask } from "@shared/types/features/checklist/checklist";

export const mockChecklistTasks: CheckListTask[] = [
  { _id: "t1", label: "Avaliar Projeto A", completed: true },
  { _id: "t2", label: "Avaliar Projeto B", completed: false },
  { _id: "t3", label: "Revisar formulário do Evento X", completed: false },
  { _id: "t4", label: "Enviar feedback conjunto", completed: true }
];