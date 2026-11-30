import type { AcademicEvent } from "@/shared/types/event/event.types";

export interface BannerInfoPillsProps {
  event: AcademicEvent;
  // Colapsa as pílulas num gatilho com balão (mobile)
  compact?: boolean;
}
