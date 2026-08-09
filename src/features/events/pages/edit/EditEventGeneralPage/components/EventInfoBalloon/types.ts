import { AcademicEvent } from "@/features/events/types/event.types";
import { Placement } from "@floating-ui/react";

export interface EventInfoBalloonProps {
  event: AcademicEvent;
  variant?: "light" | "dark";
  placement?: Placement;
}