import React from "react";
import { IconType } from "react-icons";

export interface PillSelectionCardProps {
  id: string;
  name: string;
  description?: string;
  avatarUrl?: string;
  fallbackIcon?: IconType;
  fallbackIconColor?: string;
  iconBg?: string;
  selectionMode?: boolean;
  selected?: boolean;
  disabled?: boolean;
  disabledLabel?: string;
  selectedLabel?: string;
  ariaLabel?: string;
  onToggleSelect?: () => void;
  badge?: React.ReactNode;
}
