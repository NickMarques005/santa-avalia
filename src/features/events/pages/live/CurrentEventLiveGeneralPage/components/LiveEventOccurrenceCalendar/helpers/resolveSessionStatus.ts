import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { SessionCalendarStatus } from "../types";

export function resolveSessionStatus(
  occurrence: Pick<Occurrence, "startsAt" | "endsAt">,
  now: Date | number,
): SessionCalendarStatus {
  const nowMs = typeof now === "number" ? now : now.getTime();
  if (nowMs > Date.parse(occurrence.endsAt)) return "finished";
  if (Date.parse(occurrence.startsAt) <= nowMs) return "live";
  return "scheduled";
}
