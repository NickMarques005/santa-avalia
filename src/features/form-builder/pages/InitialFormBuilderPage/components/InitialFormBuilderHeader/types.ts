import { IconType } from "react-icons";

export interface InitialFormBuilderHeaderProps {
  title?: string;
  subtitle?: string;
  icon?: IconType;
  statLabel?: string;
  statValue?: number;
  onCreateForm?: () => void;
}