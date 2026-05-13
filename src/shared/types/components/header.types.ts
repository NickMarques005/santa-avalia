import { UserRole } from "../auth/userRole.types";
import { AppUserStatus } from "../user/user.types";
import { BadgeValue } from "./badge.types";
import { TogglesMap } from "./toggle.types";

export type AccountInfo = {
  userName?: string | null;
  accountImageUri?: string | null;
  userRole?: UserRole;
  userStatus?: AppUserStatus;
};

export type HeaderBadgesMeta = {
  notifications?: BadgeValue;
  chat?: BadgeValue;
  [key: string]: BadgeValue;
};

/**
 * Props base para headers que utilizam o novo sistema de toggles
 */
export interface BaseHeaderProps {
  togglesState: TogglesMap;
  accountData?: AccountInfo;
  headerBadges?: HeaderBadgesMeta;
}

// Variante do header main
export type MainHeaderVariant = "default" | "doc" | "help";