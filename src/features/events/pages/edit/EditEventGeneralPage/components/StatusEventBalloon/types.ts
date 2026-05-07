import { EventStatus } from "@/shared/types/features/event/event.structure.types";
import { Placement } from "@floating-ui/react";

export interface StatusEventBalloonProps {
  isReady: boolean;
  status?: EventStatus;
  onPublish?: () => void;
  variant?: "light" | "dark";
  placement?: Placement;
}