import { AccountInfo, HeaderBadgesMeta } from "@/shared/types/components/header.types";
import { ButtonScheme, ButtonVariant, ToggleMenuItem, TogglesMap } from "@/shared/types/components/toggle.types";
import { ThemeMode } from "@/shared/types/theme/theme.types";

export interface UserNavigationContainerProps {
  variant?: ButtonVariant;
  scheme?: ButtonScheme;
  headerType?: "main" | "mobile" | "app";
  toggleItems: ToggleMenuItem[];
  togglesState: TogglesMap;
  accountData?: AccountInfo;
  toggleBadges?: HeaderBadgesMeta;
  hideMobileIcons?: boolean;
  useCompact?: boolean;
  mode?: ThemeMode;
  isAdmin?: boolean;
}