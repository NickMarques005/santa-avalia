import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";
import { HelpCategory } from "@/shared/types/features/help/help-category.types";
import {
  LuBookOpen,
  LuCalendarDays,
  LuChartBar,
  LuCircleHelp,
  LuClipboardList,
  LuFileText,
  LuSlidersHorizontal,
  LuUsers,
} from "react-icons/lu";

export const HELP_CENTER_CATEGORIES: HelpCategory[] = [
  {
    icon: LuBookOpen,
    title: "Primeiros passos",
    description:
      "Configure sua conta, crie seu primeiro evento e explore o sistema.",
    href: CompleteDocumentationPaths.GETTING_STARTED,
    accent: "#4f46e5",
  },
  {
    icon: LuCalendarDays,
    title: "Eventos acadêmicos",
    description:
      "Crie e gerencie feiras, bancas e outras ocasiões de avaliação.",
    href: CompleteDocumentationPaths.EVENTS,
    accent: "#0891b2",
  },
  {
    icon: LuClipboardList,
    title: "Formulários de avaliação",
    description:
      "Construa formulários personalizados com critérios, pesos e rubricas.",
    href: CompleteDocumentationPaths.FORM_BUILDER,
    accent: "#7c3aed",
  },
  {
    icon: LuFileText,
    title: "Projetos e alunos",
    description: "Cadastre projetos, vincule alunos e organize as avaliações.",
    href: CompleteDocumentationPaths.PROJECTS,
    accent: "#b45309",
  },
  {
    icon: LuUsers,
    title: "Avaliadores e colaboração",
    description:
      "Convide professores, configure múltiplos avaliadores em tempo real.",
    href: CompleteDocumentationPaths.EVENTS_COLLABORATORS,
    accent: "#059669",
  },
  {
    icon: LuChartBar,
    title: "Relatórios e métricas",
    description:
      "Gere relatórios consolidados e exporte resultados após o evento.",
    href: CompleteDocumentationPaths.REPORTS,
    accent: "#dc2626",
  },
  {
    icon: LuSlidersHorizontal,
    title: "Configurações",
    description: "Gerencie sua conta, instituição e preferências do sistema.",
    href: CompleteDocumentationPaths.SETTINGS,
    accent: "#6b7280",
  },
  {
    icon: LuCircleHelp,
    title: "Perguntas frequentes",
    description: "Respostas rápidas para as dúvidas mais comuns dos usuários.",
    href: CompleteHelpPaths.FAQ,
    accent: "#d97706",
  },
];
