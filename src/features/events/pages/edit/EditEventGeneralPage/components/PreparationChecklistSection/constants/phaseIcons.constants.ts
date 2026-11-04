import type { IconType } from "react-icons";
import { LuFileCheck, LuFlag, LuPlay, LuSettings2 } from "react-icons/lu";
import type { EventTaskPhase } from "@/features/events/types/event-task.types";

export const PHASE_ICONS: Record<EventTaskPhase, IconType> = {
  1: LuFileCheck, // Preparação
  2: LuSettings2, // Configuração
  3: LuPlay, // Execução
  4: LuFlag, // Conclusão
};
