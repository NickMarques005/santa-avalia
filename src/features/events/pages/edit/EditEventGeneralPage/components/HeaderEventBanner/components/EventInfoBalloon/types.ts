import { AcademicEvent } from "@/shared/types/event/event.types";
import { Placement } from "@floating-ui/react";

export interface EventInfoBalloonProps {
  event: AcademicEvent;
  variant?: "light" | "dark";
  placement?: Placement;
}