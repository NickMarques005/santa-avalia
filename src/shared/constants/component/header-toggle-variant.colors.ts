import { ToggleVariant } from "@/shared/types/components/toggle.types";

export type HeaderToggleColorConfig = {
  color: string;
  hoverColor: string;
  activeColor: string;
  badgeColor: string;
  buttonVariant: ToggleVariant;
};

export const headerToggleColorVariantConfig: Record<
  ToggleVariant,
  HeaderToggleColorConfig
> = {
  default: {
    color: "#999",
    hoverColor: "#666",
    activeColor: "#e9565bff",
    badgeColor: "#d12a30",
    buttonVariant: "default",
  },
  ghost: {
    color: "#eee",
    hoverColor: "#fff",
    activeColor: "#e9565bff",
    badgeColor: "#d12a30",
    buttonVariant: "ghost",
  },
};