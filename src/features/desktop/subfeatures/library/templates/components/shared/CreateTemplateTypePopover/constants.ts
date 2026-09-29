import { IconType } from "react-icons";
import { RiFileList3Line } from "react-icons/ri";
import { FaGraduationCap, FaChartSimple } from "react-icons/fa6";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";

export interface CreateTemplateTypeCard {
  type: TemplatesTabType;
  label: string;
  description: string;
  icon: IconType;
}

export const CREATE_TEMPLATE_TYPE_CARDS: CreateTemplateTypeCard[] = [
  {
    type: "forms",
    label: "Formulário",
    description: "Estrutura de avaliação pronta para reaproveitar.",
    icon: RiFileList3Line,
  },
  {
    type: "disciplines",
    label: "Disciplina",
    description: "Ficha de disciplina para novos eventos.",
    icon: FaGraduationCap,
  },
  {
    type: "reports",
    label: "Relatório",
    description: "Modelo de relatório para reaproveitar métricas.",
    icon: FaChartSimple,
  },
];
