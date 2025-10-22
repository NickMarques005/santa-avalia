export interface FormControlRowProps {
  id?: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  control: React.ReactNode;
  className?: string;
  compact?: boolean;
  hasDivider?: boolean;
}