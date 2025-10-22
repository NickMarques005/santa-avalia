import { AccountInfo, HeaderBadgesMeta } from "@/shared/types/components/header.types";
import { ToggleMenuItem, TogglesMap } from "@/shared/types/components/toggle.types";

export type UserNavigationContainerVariant = "default" | "ghost";

export interface UserNavigationContainerProps {
  variant?: UserNavigationContainerVariant;
  headerType?: "main" | "mobile" | "app";
  toggleItems: ToggleMenuItem[];
  togglesState: TogglesMap;
  accountData?: AccountInfo;
  toggleBadges?: HeaderBadgesMeta;
  hideMobileIcons?: boolean;
  useCompact?: boolean;
}