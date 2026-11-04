import { IconType } from "react-icons";
import {
  FaBookOpen,
  FaClipboardCheck,
  FaFileAlt,
  FaFolderOpen,
  FaStar,
  FaUsers,
} from "react-icons/fa";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import type { EventGeneralResourceKey } from "@/features/events/types/event.general.types";

export interface ResourceCardConfig {
  // Chave do recurso em `EventGeneralResources` (os números vêm de GET /events/:id/general)
  key: EventGeneralResourceKey;
  title: string;
  icon: IconType;
  buildTo: (eventId: string) => string;
}

// Ordem de exibição dos cards
export const RESOURCE_CARD_CONFIGS: readonly ResourceCardConfig[] = [
  {
    key: "projects",
    title: "Projetos",
    icon: FaFolderOpen,
    buildTo: (id) => getCompleteResourcePath(id, "PROJECTS"),
  },
  {
    key: "forms",
    title: "Formulários",
    icon: FaFileAlt,
    buildTo: (id) => getCompleteResourcePath(id, "FORMS"),
  },
  {
    key: "disciplines",
    title: "Disciplinas",
    icon: FaBookOpen,
    buildTo: (id) => getCompleteResourcePath(id, "DISCIPLINES"),
  },
  {
    key: "evaluations",
    title: "Avaliações",
    icon: FaStar,
    buildTo: (id) => getCompleteResourcePath(id, "EVALUATIONS"),
  },
  {
    key: "members",
    title: "Membros",
    icon: FaUsers,
    buildTo: (id) => CompleteCurrentEventEditPaths.MEMBERS.replace(":id", id),
  },
  {
    key: "tasks",
    title: "Tarefas",
    icon: FaClipboardCheck,
    buildTo: (id) => CompleteCurrentEventEditPaths.TASKS.replace(":id", id),
  },
];

// Janela da variação calculada pelo backend (EVENT_GENERAL_TREND_WINDOW_DAYS)
export const RESOURCE_TREND_LABEL = "nos últimos 30 dias";

// Valor mostrado enquanto o número não existe (carregando ou indisponível)
export const RESOURCE_PLACEHOLDER = "—";
