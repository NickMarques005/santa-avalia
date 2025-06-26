export interface AuthenticationHeaderProps {
  clearRole?: () => void;
  variant?: "default" | "outline-red" | "outline-white";
  clearRoleVariant?: "default" | "white" | "outline";
  showLabel?: boolean;
  isMobile?: boolean;
}
