import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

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