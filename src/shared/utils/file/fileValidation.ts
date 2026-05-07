import { FileValidationConfig, FileValidationError } from "@/shared/types/features/file/file.validation.types";
import { IconType } from "react-icons";
import { LuArchive, LuFile, LuFileText, LuFileType, LuImage, LuMusic, LuPresentation, LuTable, LuVideo } from "react-icons/lu";


// Valida quantidade de arquivos
export const validateFileQuantity = (
  files: File[],
  maxFiles: number
): FileValidationError | null => {
  if (files.length > maxFiles) {
    return {
      type: "quantity",
      message: `Máximo de ${maxFiles} arquivo(s) permitido(s). Você selecionou ${files.length}.`,
    };
  }
  return null;
};

// Valida tamanho de arquivo individual
export const validateFileSize = (
  file: File,
  maxSizeMB: number
): FileValidationError | null => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  if (file.size > maxSizeBytes) {
    return {
      type: "size",
      message: `"${file.name}" excede ${maxSizeMB}MB (${formatFileSize(
        file.size
      )})`,
      file,
    };
  }
  return null;
};

// Valida tamanhos de múltiplos arquivos
export const validateFileSizes = (
  files: File[],
  maxSizeMB: number
): FileValidationError[] => {
  const errors: FileValidationError[] = [];

  files.forEach((file) => {
    const error = validateFileSize(file, maxSizeMB);
    if (error) errors.push(error);
  });

  return errors;
};

// Valida tipo MIME do arquivo
export const validateFileType = (
  file: File,
  allowedTypes: string[]
): FileValidationError | null => {
  // Se permite todos
  if (allowedTypes.includes("*/*")) return null;

  // Verifica tipo exato ou categoria
  const isAllowed = allowedTypes.some((type) => {
    if (type.endsWith("/*")) {
      // image/* aceita image/png, image/jpeg, etc
      const category = type.split("/")[0];
      return file.type.startsWith(`${category}/`);
    }
    return file.type === type;
  });

  if (!isAllowed) {
    return {
      type: "type",
      message: `"${file.name}" não é um tipo permitido (${file.type})`,
      file,
    };
  }

  return null;
};

// Valida tipos de múltiplos arquivos
export const validateFileTypes = (
  files: File[],
  allowedTypes: string[]
): FileValidationError[] => {
  const errors: FileValidationError[] = [];

  files.forEach((file) => {
    const error = validateFileType(file, allowedTypes);
    if (error) errors.push(error);
  });

  return errors;
};

// Valida extensão do arquivo
export const validateFileExtension = (
  file: File,
  allowedExtensions: string[]
): FileValidationError | null => {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (!extension || !allowedExtensions.includes(extension)) {
    return {
      type: "extension",
      message: `"${file.name}" possui extensão não permitida (.${extension})`,
      file,
    };
  }

  return null;
};

// Valida arquivo completo (quantidade, tamanho, tipo)
export const validateFiles = (
  files: File[],
  config: FileValidationConfig
): FileValidationError[] => {
  const errors: FileValidationError[] = [];

  // Quantidade
  if (config.maxFiles !== undefined) {
    const quantityError = validateFileQuantity(files, config.maxFiles);
    if (quantityError) errors.push(quantityError);
  }

  // Tamanho
  if (config.maxSizeMB !== undefined) {
    const sizeErrors = validateFileSizes(files, config.maxSizeMB);
    errors.push(...sizeErrors);
  }

  // Tipo MIME
  if (config.allowedTypes !== undefined && config.allowedTypes.length > 0) {
    const typeErrors = validateFileTypes(files, config.allowedTypes);
    errors.push(...typeErrors);
  }

  // Extensão
  if (
    config.allowedExtensions !== undefined &&
    config.allowedExtensions.length > 0
  ) {
    files.forEach((file) => {
      const error = validateFileExtension(file, config.allowedExtensions!);
      if (error) errors.push(error);
    });
  }

  return errors;
};

// Formata tamanho de arquivo para leitura humana
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${Math.round((bytes / Math.pow(k, i)) * 100) / 100} ${sizes[i]}`;
};

// Formata mensagens de erro em string legível
export const formatValidationErrors = (
  errors: FileValidationError[]
): string => {
  return errors.map((error) => error.message).join("\n");
};

// Verifica se arquivo é imagem
export const isImageFile = (file: File): boolean => {
  return file.type.startsWith("image/");
};

// Verifica se arquivo é PDF
export const isPdfFile = (file: File): boolean => {
  return file.type === "application/pdf";
};

// Verifica se arquivo é documento
export const isDocumentFile = (file: File): boolean => {
  const documentTypes = [
    "application/pdf", // Arquivo Pdf
    "application/msword", // Arquivo Word
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // Arquivo Word
    "application/vnd.ms-excel", // Arquivo Excel
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // Arquivo Excel
    "application/vnd.ms-powerpoint", // Arquivo PowerPoint
    "application/vnd.openxmlformats-officedocument.presentationml.presentation", // Arquivo PowerPoint
  ];

  return documentTypes.includes(file.type);
};

// Obtém ícone adequado para tipo de arquivo
export const getFileIcon = (file: File): IconType => {
  if (isImageFile(file)) return LuImage;
  if (isPdfFile(file)) return LuFileText;

  if (file.type.includes("word")) return LuFileType;
  if (file.type.includes("excel") || file.type.includes("spreadsheet"))
    return LuTable;
  if (file.type.includes("powerpoint") || file.type.includes("presentation"))
    return LuPresentation;
  if (file.type.includes("video")) return LuVideo;
  if (file.type.includes("audio")) return LuMusic;
  if (file.type.includes("zip") || file.type.includes("compressed"))
    return LuArchive;

  return LuFile;
};
