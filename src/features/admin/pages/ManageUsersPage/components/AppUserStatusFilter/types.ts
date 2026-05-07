export interface AppUserStatusFilterProps {
  categories: Array<{
    label: string;
    value: string;
    icon: ReactNode;
  }>;
  selected: string;
  onSelect: (value: string) => void;
  className?: string;
}