export interface BaseFormFieldProps {
  id: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
  placeholder?: string;
  disabled?: boolean;
  showTitle?: boolean;
  title?: string;
  titleColor?: "default" | "light" | "dark" | "custom";
  theme?: "default" | "settings" | "form" | "admin";
  variant?: "default" | "flat";
  errorMessage?: string;
  errorMessageColor?: "default" | "light";
  errorMessagePosition?: "right" | "left";
  maxWidth?: string;
}

export interface FormTextAreaFieldProps extends BaseFormFieldProps {
  rows?: number;
}