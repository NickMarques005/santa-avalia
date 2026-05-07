import { ThemeMode } from "@/shared/types/theme/theme.types";

export interface UserButtonProps {
  userName: string;
  accountImageUri?: string;
  open: boolean;
  onToggle: () => void;
  triggerRef?: React.Ref<HTMLButtonElement>;
  isAdmin?: boolean;
  mode?: ThemeMode;
}
