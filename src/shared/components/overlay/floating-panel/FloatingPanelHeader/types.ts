import { DefaultBadgeProps, DefaultMetaInfoProps } from "@/shared/types/ui/base.types";

export interface FloatingPanelHeaderProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  hasUnsavedChanges?: boolean;
  metaInfo?: DefaultMetaInfoProps;
  badge?: DefaultBadgeProps;
  className?: string;
  actionsDisabled?: boolean;
}