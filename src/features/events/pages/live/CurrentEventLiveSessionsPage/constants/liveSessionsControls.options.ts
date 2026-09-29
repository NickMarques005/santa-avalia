import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import type { LiveSessionsScope } from "../types/liveSessions.types";

export const LIVE_SESSIONS_SCOPE_VALUES = ["mine", "all"] as const satisfies readonly LiveSessionsScope[];

export const liveSessionsScopeOptions: ViewToggleOption<LiveSessionsScope>[] = [
  { value: "mine", label: "Minhas sessões" },
  { value: "all", label: "Todas" },
];
