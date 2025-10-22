export interface ActionButtonProps {
  nameIcon: string;
  iconSize?: number;
  content?: string;
  onClick: () => void;
  variant?: "default" | "admin" | "red" | "outline";
  style?: React.CSSProperties;
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}
