import { BorderUIPosition } from "@/shared/types/ui/placement.types";

export interface DefaultSelectWrapperProps {
  id: string;
  isSelected: boolean;
  onToggle: (id: string) => void;
  children: React.ReactNode;
  className?: string;
  checkboxPosition?: BorderUIPosition;
  accentColor?: "indigo" | "orange" | "green" | "red" | "blue";
  ariaLabel?: string;
}