import { BorderUIPosition } from "@/shared/types/ui/placement.types";

export interface CardSelectWrapperProps {
  id: string;
  isSelected: boolean;
  onToggle: (id: string) => void;
  children: React.ReactNode;
  className?: string;
  checkboxPosition?: BorderUIPosition;
  accentColor?: "indigo" | "orange" | "green" | "red" | "blue" | "purple";
  borderWidth?: 2 | 3 | 4;
  showBorderOnHover?: boolean;
  ariaLabel?: string;
}