export type RoleBadgeVariant = "list" | "grid" | "small";

export type RoleBadgeAppearance = "filled" | "outlined";

export interface RoleBadgeProps {
  role?: string | null;
  variant?: RoleBadgeVariant;
  appearance?: RoleBadgeAppearance;
  className?: string;
  title?: string;
  forceRole?: string | null;
  isOrganizer?: boolean;
}
