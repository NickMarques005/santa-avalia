import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderEditableFileUploadProps {
  fileConfig: {
    maxFiles: number;
    allowedTypes: string[];
    maxSizeMB: number;
  };
  onFileConfigChange?: (config: {
    maxFiles: number;
    allowedTypes: string[];
    maxSizeMB: number;
  }) => void;
  disabled?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}