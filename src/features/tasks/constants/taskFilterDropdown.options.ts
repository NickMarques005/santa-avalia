import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { TaskRelatedType } from "@/features/tasks/types/task.types";
import {
  FaBox,
  FaCalendar,
  FaChartSimple,
  FaClipboardList,
  FaFile,
  FaList,
} from "react-icons/fa6";
import { IoIosConstruct } from "react-icons/io";

export type MyTaskFilterType = TaskRelatedType | "all";

export const myTaskFilterDropdownOptions: SelectDropdownOption<MyTaskFilterType>[] =
  [
    {
      value: "all",
      label: "Todos",
      icon: FaList,
    },
    {
      value: "event",
      label: "Evento",
      icon: FaCalendar,
    },
    {
      value: "project",
      label: "Projeto",
      icon: FaBox,
    },
    {
      value: "form",
      label: "Formulário",
      icon: FaFile,
    },
    {
      value: "form-builder",
      label: "Form Builder",
      icon: IoIosConstruct,
    },
    {
      value: "evaluation",
      label: "Avaliação",
      icon: FaClipboardList,
    },
    {
      value: "report",
      label: "Relatório",
      icon: FaChartSimple,
    },
  ];
