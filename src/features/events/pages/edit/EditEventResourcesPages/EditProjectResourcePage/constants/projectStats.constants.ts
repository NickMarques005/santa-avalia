import { IconType } from "react-icons";
import {
  LuCircleCheck,
  LuClipboardCheck,
  LuCalendarClock,
  LuTriangleAlert,
  LuFolders,
} from "react-icons/lu";

export type ProjectStatKey = "total" | "published" | "scheduled" | "evaluated" | "attention";

export interface ProjectStatConfig {
  key: ProjectStatKey;
  icon: IconType;
  label: string;
  description: string;
}

// Com o evento encerrado "Agendados" perde o sentido: o card passa a contar os projetos avaliados
export const PROJECT_EVALUATED_STAT_CONFIG: ProjectStatConfig = {
  key: "evaluated",
  icon: LuClipboardCheck,
  label: "Avaliados",
  description: "Com todas as avaliações concluídas",
};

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
    key: "scheduled",
    icon: LuCalendarClock,
    label: "Agendados",
    description: "Publicados com sessão designada",
  },
  {
    key: "attention",
    icon: LuTriangleAlert,
    label: "Em Atenção",
    description: "Requerem sua atenção",
  },
];
