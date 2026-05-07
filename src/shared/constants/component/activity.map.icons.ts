import {
  EventActivityScope,
  ActivityEntityType,
} from "@/shared/types/features/activity/activity.types";
import { IconType } from "react-icons";
import { FaBell, FaRegComments, FaRegUser } from "react-icons/fa6";
import {
  LuBell,
  LuClipboardPen,
  LuDatabase,
  LuFile,
  LuFolderOpen,
  LuPencilRuler,
  LuServer,
  LuUsersRound,
} from "react-icons/lu";
import { MdTaskAlt } from "react-icons/md";
import { TbChartBar, TbSettings } from "react-icons/tb";

export interface ActivityIconInfo {
  icon: IconType; // componente de ícone
  bgClass: string; // classe CSS que aplica background/gradiente
}

/**
 * Mapa principal de ícones por tipo de entidade.
 */
export const activityEntityIconMap: Partial<
  Record<ActivityEntityType, ActivityIconInfo>
> = {
  // Event Activity Types
  project: { icon: LuFolderOpen, bgClass: "bgProject" },
  evaluation: { icon: LuClipboardPen, bgClass: "bgEvaluation" },
  report: { icon: TbChartBar, bgClass: "bgReport" },
  form: { icon: LuFile, bgClass: "bgForm" },
  "form-builder": { icon: LuPencilRuler, bgClass: "bg FormBuilder" },
  chat: { icon: FaRegComments, bgClass: "bgChat" },
  "manage-user": { icon: LuUsersRound, bgClass: "bgManageUser" },
  task: { icon: MdTaskAlt, bgClass: "bgTask" },
  "event-settings": { icon: TbSettings, bgClass: "bgEventSettings" },
  resource: { icon: LuDatabase, bgClass: "bgResource" },
  default: { icon: LuBell, bgClass: "bgDefault" },
  // App Activity Types
  system: { icon: LuServer, bgClass: "bgSystem" },
  notification: { icon: LuBell, bgClass: "bgNotification" },

  // User Activity Types
  user: { icon: FaRegUser, bgClass: "bgUser" },
};

/**
 * Evento/escopo -> reusa ícones do mapa principal para consistência.
 * Inclui explicitamente 'default' e 'task'.
 */
export const eventActivityScopeIconMap: Partial<
  Record<EventActivityScope, ActivityIconInfo>
> = {
  project: activityEntityIconMap.project!,
  evaluation: activityEntityIconMap.evaluation!,
  "manage-user": activityEntityIconMap["manage-user"]!,
  form: activityEntityIconMap.form!,
  "form-builder": activityEntityIconMap["form-builder"]!,
  chat: activityEntityIconMap.chat!,
  "event-settings": activityEntityIconMap["event-settings"]!,
  resource: activityEntityIconMap.resource!,
  report: activityEntityIconMap.report!,
  task: activityEntityIconMap.task!,
  default: { icon: FaBell, bgClass: "bgDefault" },
};

/**
 * Helper seguro para obter info do ícone por type (retorna fallback se necessário).
 */
export const DEFAULT_ICON_INFO: ActivityIconInfo = {
  icon: FaBell,
  bgClass: "bgDefault",
};

export function getActivityIconInfo(type?: string | null): ActivityIconInfo {
  if (!type) return DEFAULT_ICON_INFO;
  if ((activityEntityIconMap as any)[type])
    return (activityEntityIconMap as any)[type];
  if ((eventActivityScopeIconMap as any)[type])
    return (eventActivityScopeIconMap as any)[type];
  return DEFAULT_ICON_INFO;
}

export function getEventScopeIconInfo(scope?: string | null): ActivityIconInfo {
  if (!scope) return DEFAULT_ICON_INFO;
  return (eventActivityScopeIconMap as any)[scope] ?? DEFAULT_ICON_INFO;
}
