import { ResourceStatusTone } from "@/shared/constants/component/resource-status-tone.config";

export type ResourceStatusBadgeSize = "sm" | "md";

export interface ResourceStatusBadgeProps {
  label: string;
  tone: ResourceStatusTone;
  showDot?: boolean;
  size?: ResourceStatusBadgeSize;
  className?: string;
  style?: React.CSSProperties;
}
