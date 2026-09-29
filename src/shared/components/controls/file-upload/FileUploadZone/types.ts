import { UseFileUploadOptions } from "@/shared/hooks/file/useFileUpload";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface FileUploadZoneProps extends UseFileUploadOptions {
  id?: string;
  name?: string;
  disabled?: boolean;
  className?: string;
  showGrid?: boolean;
  gridColumns?: number;
  uploadText?: string;
  uploadHint?: string;
  dragText?: string;
  emptyText?: string;
  themeColor?: FormThemeColor;
}