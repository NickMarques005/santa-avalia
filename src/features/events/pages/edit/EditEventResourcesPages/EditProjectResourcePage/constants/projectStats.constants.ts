import { IconType } from "react-icons";
import {
  LuCircleCheck,
  LuClock,
  LuTriangleAlert,
  LuFolders,
} from "react-icons/lu";

export type ProjectStatKey = "total" | "published" | "incomplete" | "attention";

export interface ProjectStatConfig {
  key: ProjectStatKey;
  icon: IconType;
  label: string;
  description: string;
}

// Ordem de exibição dos 4 stat cards no topo da página
export const PROJECT_STATS_CONFIG: ProjectStatConfig[] = [
  {
    key: "total",
    icon: LuFolders,
    label: "Total de Projetos",
    description: "Todos os projetos cadastrados",
  },
  {
    key: "published",
    icon: LuCircleCheck,
    label: "Publicados",
    description: "Prontos para avaliação",
  },
  {
    key: "incomplete",
    icon: LuClock,
    label: "Incompletos",
    description: "Avaliações em andamento, faltam concluir",
  },
  {
    key: "attention",
    icon: LuTriangleAlert,
    label: "Em Atenção",
    description: "Requerem sua atenção",
  },
];
