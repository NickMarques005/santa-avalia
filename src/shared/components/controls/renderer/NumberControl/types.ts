export interface NumberControlProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  onBlur?: () => void;
  min?: number;
  max?: number;
  step?: number;
  helpText?: string;
  placeholder?: string;
  className?: string;
  themeClassName?: string;
}