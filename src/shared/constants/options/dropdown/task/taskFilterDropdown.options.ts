import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { AppTaskType } from "@/shared/types/features/task/task.types";

export type MyTaskFilterType = AppTaskType | "all";

export const myTaskFilterDropdownOptions: SelectDropdownOption<MyTaskFilterType>[] = [
  { value: "all", label: "Todos", iconName: "FaList" },
  { value: "event", label: "Evento", iconName: "FaCalendar" },
  { value: "project", label: "Projeto", iconName: "FaBox" },
  { value: "form", label: "Formulário", iconName: "FaFile" },
  { value: "form-builder", label: "Form Builder", iconName: "IoIosConstruct" },
  { value: "evaluation", label: "Avaliação", iconName: "FaClipboardList" },
  { value: "report", label: "Relatório", iconName: "FaChartSimple" },
];