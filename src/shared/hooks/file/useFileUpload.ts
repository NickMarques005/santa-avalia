import { useState, useCallback, useRef, useEffect, RefObject } from "react";
import { FilePreview } from "@/shared/types/features/file/file.types";
import { FileValidationConfig, FileValidationError } from "@/shared/types/features/file/file.validation.types";
import { arrayToFileList, fileListToArray, getFileListCount, removeFileFromFileList } from "@/shared/utils/file/fileListing";
import { formatValidationErrors, isImageFile, validateFiles } from "@/shared/utils/file/fileValidation";
import { requestToastService } from "@/resources/toast/requestToastService";


export interface UseFileUploadOptions {
  maxFiles?: number;
  maxSizeMB?: number;
  allowedTypes?: string[];
  allowedExtensions?: string[];
  onFilesChange?: (files: FileList | null) => void;
  onError?: (errors: FileValidationError[]) => void;
  initialFiles?: FileList | null;
}

export interface UseFileUploadReturn {
  files: FileList | null;
  previews: FilePreview[];
  isDragging: boolean;
  remainingSlots: number;
  canAddMore: boolean;
  inputRef: RefObject<HTMLInputElement | null>;

  // Actions
  addFiles: (newFiles: FileList | File[]) => void;
  removeFile: (index: number) => void;
  clearFiles: () => void;
  openFilePicker: () => void;

  // Drag & Drop handlers
  handleDragEnter: (e: React.DragEvent) => void;
  handleDragLeave: (e: React.DragEvent) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;

  // Input handler
  handleFileInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Hook reutilizável para gerenciar upload de arquivos
 * Suporta validação, preview, drag & drop
 */
export const useFileUpload = (
  options: UseFileUploadOptions = {}
): UseFileUploadReturn => {
  const {
    maxFiles = 10,
    maxSizeMB = 5,
    allowedTypes = ["*/*"],
    allowedExtensions,
    onFilesChange,
    onError,
    initialFiles = null,
  } = options;

  const [files, setFiles] = useState<FileList | null>(initialFiles);
  const [previews, setPreviews] = useState<FilePreview[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const dragCounter = useRef(0);

  // Validação config
  const validationConfig: FileValidationConfig = {
    maxFiles,
    maxSizeMB,
    allowedTypes,
    allowedExtensions,
  };

  // Calcula slots restantes
  const currentCount = getFileListCount(files);
  const remainingSlots = maxFiles - currentCount;
  const canAddMore = remainingSlots > 0;

  // Gera previews quando files muda
  const generatePreviews = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) {
        setPreviews([]);
        return;
      }

      const filesArray = fileListToArray(fileList);
      const newPreviews: FilePreview[] = filesArray.map((file) => {
        const isImage = isImageFile(file);
        const preview = isImage ? URL.createObjectURL(file) : "";

        return { file, preview, isImage };
      });

      // Cleanup URLs anteriores
      previews.forEach((p) => {
        if (p.preview) URL.revokeObjectURL(p.preview);
      });

      setPreviews(newPreviews);
    },
    [previews]
  );

  // Adiciona arquivos com validação
  const addFiles = useCallback(
    (newFiles: FileList | File[]) => {
      const newFilesArray = Array.isArray(newFiles)
        ? newFiles
        : fileListToArray(newFiles);
      const existingFilesArray = files ? fileListToArray(files) : [];

      // Combina arquivos
      const combinedFiles = [...existingFilesArray, ...newFilesArray];

      // Valida
      const errors = validateFiles(combinedFiles, validationConfig);

      if (errors.length > 0) {
        onError?.(errors);

        requestToastService.error(formatValidationErrors(errors));

        // Reseta input
        if (inputRef.current) {
          inputRef.current.value = "";
        }

        return;
      }

      // Atualiza state
      const newFileList = arrayToFileList(combinedFiles);
      setFiles(newFileList);
      generatePreviews(newFileList);
      onFilesChange?.(newFileList);

      // Reseta input para permitir re-seleção
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [files, validationConfig, onError, onFilesChange, generatePreviews]
  );

  // Remove arquivo por índice
  const removeFile = useCallback(
    (index: number) => {
      const newFileList = removeFileFromFileList(files, index);
      setFiles(newFileList);
      generatePreviews(newFileList);
      onFilesChange?.(newFileList);
    },
    [files, generatePreviews, onFilesChange]
  );

  // Limpa todos os arquivos
  const clearFiles = useCallback(() => {
    // Cleanup previews
    previews.forEach((p) => {
      if (p.preview) URL.revokeObjectURL(p.preview);
    });

    setFiles(null);
    setPreviews([]);
    onFilesChange?.(null);

    // Reseta input
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [previews, onFilesChange]);

  // Abre file picker
  const openFilePicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  // Handler do input file
  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = e.target.files;
      if (selectedFiles && selectedFiles.length > 0) {
        addFiles(selectedFiles);
      }
    },
    [addFiles]
  );

  // Drag & Drop handlers
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    dragCounter.current++;

    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    dragCounter.current--;

    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      setIsDragging(false);
      dragCounter.current = 0;

      const droppedFiles = e.dataTransfer.files;
      if (droppedFiles && droppedFiles.length > 0) {
        addFiles(droppedFiles);
      }
    },
    [addFiles]
  );

  // Cleanup ao desmontar
  useEffect(() => {
    return () => {
      previews.forEach((p) => {
        if (p.preview) URL.revokeObjectURL(p.preview);
      });
    };
  }, []);

  return {
    files,
    previews,
    isDragging,
    remainingSlots,
    canAddMore,
    inputRef,

    addFiles,
    removeFile,
    clearFiles,
    openFilePicker,

    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,

    handleFileInputChange,
  };
};
