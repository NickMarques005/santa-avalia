import { EventStatus } from "@/features/events/types/event.structure.types";
import { Placement } from "@floating-ui/react";

export interface StatusEventBalloonProps {
  isReady: boolean;
  status?: EventStatus;
  variant?: "light" | "dark";
  placement?: Placement;
}