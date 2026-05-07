import { CountdownMode, CountdownResult } from "@/shared/types/time/countdown.types";

export interface DefaultCountdownBannerProps {
  countdown?: CountdownResult | null;
  mode?: CountdownMode;
  className?: string;
  isMobile?: boolean;
}