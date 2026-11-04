import { IconType } from "react-icons";
import { TbBook, TbChartBar, TbClipboardText, TbFolder } from "react-icons/tb";
import { EventResourceActionType } from "@/features/events/constants/eventResourceActionDropdown.options";

export interface CreateResourceTypeCard {
  type: EventResourceActionType;
  label: string;
  description: string;
  icon: IconType;
}

// Mesmos ícones de KIND_ICON (resourceKindVisuals) — o card precisa de
// IconType (aceita className) em vez do ComponentType restrito de lá.
export const CREATE_RESOURCE_TYPE_CARDS: CreateResourceTypeCard[] = [
  {
    type: "project",
    label: "Projeto",
    description: "Trabalho apresentado e avaliado no evento.",
    icon: TbFolder,
  },
  {
    type: "discipline",
    label: "Disciplina",
    description: "Disciplina e professores responsáveis.",
    icon: TbBook,
  },
  {
    type: "form",
    label: "Formulário",
    description: "Estrutura de avaliação para os avaliadores.",
    icon: TbClipboardText,
  },
  {
    type: "report",
    label: "Relatório",
    description: "Métricas e análises consolidadas do evento.",
    icon: TbChartBar,
  },
];
