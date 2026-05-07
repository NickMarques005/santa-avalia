export interface FileValidationConfig {
  maxFiles?: number;
  maxSizeMB?: number;
  allowedTypes?: string[];
  allowedExtensions?: string[];
}

export interface FileValidationError {
  type: "quantity" | "size" | "type" | "extension";
  message: string;
  file?: File;
}