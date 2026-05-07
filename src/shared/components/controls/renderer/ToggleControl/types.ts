export interface ToggleControlProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  gradient?: string;
  useGradient?: boolean;
  className?: string;
}