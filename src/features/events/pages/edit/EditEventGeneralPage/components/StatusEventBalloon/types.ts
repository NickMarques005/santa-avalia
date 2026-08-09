import { EventStatus } from "@/features/events/types/event.structure.types";
import { Placement } from "@floating-ui/react";

export interface StatusEventBalloonProps {
  isReady: boolean;
  status?: EventStatus;
  onPublish?: () => void;
  variant?: "light" | "dark";
  placement?: Placement;
}