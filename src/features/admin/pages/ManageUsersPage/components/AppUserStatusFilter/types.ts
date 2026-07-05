import { IconType } from "react-icons";

export interface AppUserStatusFilterProps {
  categories: Array<{
    label: string;
    value: string;
    icon: IconType;
  }>;
  selected: string;
  onSelect: (value: string) => void;
  className?: string;
}