export interface CheckboxControlProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  helpText?: string;
  checkboxColor?: string;
  className?: string;
  themeClassName?: string;
  selectedThemeClassName?: string;
}
