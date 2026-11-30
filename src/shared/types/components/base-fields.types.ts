
export interface BaseFieldProps {
  id: string;
  question?: string;
  placeholder?: string;
  isRequired?: boolean;
  disabled?: boolean;
  value?: unknown;
  onChange?: (value: unknown) => void;
  error?: string;
}

export interface OptionItem {
  id: string;
  label: string;
  imageUrl?: string;
  imageId?: string | null;
}

export interface OptionsFieldProps extends BaseFieldProps {
  options: OptionItem[];
}

export interface ScaleConfig {
  min: number;
  max: number;
  step?: number;
  minLabel?: string;
  maxLabel?: string;
}

export interface ScaleFieldProps extends BaseFieldProps {
  scale: ScaleConfig;
}

export interface FileConfig {
  maxFiles?: number;
  allowedTypes?: string[];
  maxSizeMB?: number;
}

export interface FileFieldProps extends BaseFieldProps {
  fileConfig?: FileConfig;
}

export interface GridConfig {
  rows: string[];
  cols: string[];
}

export interface GridFieldProps extends BaseFieldProps {
  grid: GridConfig;
  multiple?: boolean;
}

export interface ValidationConfig {
  min?: number;
  max?: number;
  regex?: string;
  message?: string;
}

export interface TextFieldProps extends BaseFieldProps {
  validation?: ValidationConfig;
  multiline?: boolean;
}

export interface NumberFieldProps extends BaseFieldProps {
  validation?: ValidationConfig;
  min?: number;
  max?: number;
  step?: number;
}

export interface DateTimeFieldProps extends BaseFieldProps {
  validation?: ValidationConfig;
  type?: 'date' | 'time' | 'datetime';
}