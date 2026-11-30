import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import type { ButtonProps } from "@/shared/types/components/toggle.types";

export interface CustomFeatureMessageCta {
  label: string;
  onClick: () => void;
  icon?: IconType;
  scheme?: ButtonProps["scheme"];
  variant?: ButtonProps["variant"];
  loading?: boolean;
  disabled?: boolean;
}

export interface CustomFeatureMessageProps {
  title: string;
  description?: ReactNode;
  illustrationSrc?: string;
  illustrationAlt?: string;
  /** Cor CSS que tinge a ilustração P&B (ex.: `var(--evaluation-theme-color)`); sem ela a imagem sai como é. */
  illustrationTint?: string;
  cta?: CustomFeatureMessageCta;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}
