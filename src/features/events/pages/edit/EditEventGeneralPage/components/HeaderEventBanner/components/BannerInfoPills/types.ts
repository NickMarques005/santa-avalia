import type { AcademicEvent } from "@/features/events/types/event.types";

export interface BannerInfoPillsProps {
  event: AcademicEvent;
  // Colapsa as pílulas num gatilho com balão (mobile)
  compact?: boolean;
}
