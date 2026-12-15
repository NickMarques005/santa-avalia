import { LuCalendarDays, LuChartColumn, LuFolder, LuSquareCheck } from "react-icons/lu";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { ShowcaseTab } from "../types";

export const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: "evaluations",
    label: "Avaliações",
    icon: LuSquareCheck,
    description:
      "Avalie cada projeto por critério, com pesos e rubricas. A nota parcial é calculada enquanto você preenche, e a nota final consolida todos os avaliadores.",
    cta: { label: "Começar a avaliar", to: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS },
  },
  {
    id: "events",
    label: "Eventos",
    icon: LuCalendarDays,
    description:
      "Organize feiras, bancas e mostras num só lugar. Datas, projetos e avaliadores de cada evento à vista.",
    cta: { label: "Ver eventos", to: MainPaths.EVENTS },
  },
  {
    id: "projects",
    label: "Projetos",
    icon: LuFolder,
    description:
      "Cadastre os projetos dos alunos e acompanhe o status de cada um, de submetido a avaliado.",
    // Projetos são cadastrados dentro de cada evento
    cta: { label: "Cadastrar projetos", to: CompleteDesktopPaths.WORKSPACE_MY_EVENTS },
  },
  {
    id: "reports",
    label: "Relatórios",
    icon: LuChartColumn,
    description:
      "Veja a média por critério, a distribuição das notas e a premiação do evento. Exporte quando quiser.",
    cta: { label: "Ver relatórios", to: CompleteDesktopPaths.LIBRARY_REPORTS },
  },
];
