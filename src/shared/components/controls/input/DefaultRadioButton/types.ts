export interface DefaultRadioButtonProps {
  id?: string;
  checked?: boolean;
  disabled?: boolean;
  color?: string;
  size?: number;
  onChange?: (checked: boolean) => void;
  className?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
}