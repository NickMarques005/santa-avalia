// Converte FileList para Array
export const fileListToArray = (fileList: FileList | null): File[] => {
  if (!fileList) return [];
  return Array.from(fileList);
};

// Converte Array para FileList
export const arrayToFileList = (files: File[]): FileList => {
  const dt = new DataTransfer();
  files.forEach((file) => dt.items.add(file));
  return dt.files;
};

// Adiciona arquivos a um FileList existente
export const addFilesToFileList = (
  existingFiles: FileList | null,
  newFiles: FileList | File[]
): FileList => {
  const existing = fileListToArray(existingFiles);
  const toAdd = Array.isArray(newFiles) ? newFiles : fileListToArray(newFiles);
  
  const combined = [...existing, ...toAdd];
  return arrayToFileList(combined);
};

// Remove arquivo de FileList por índice
export const removeFileFromFileList = (
  fileList: FileList | null,
  indexToRemove: number
): FileList => {
  const files = fileListToArray(fileList);
  const filtered = files.filter((_, index) => index !== indexToRemove);
  return arrayToFileList(filtered);
};

// Remove múltiplos arquivos de FileList por índices
export const removeFilesFromFileList = (
  fileList: FileList | null,
  indicesToRemove: number[]
): FileList => {
  const files = fileListToArray(fileList);
  const filtered = files.filter((_, index) => !indicesToRemove.includes(index));
  return arrayToFileList(filtered);
};

// Limita FileList a um número máximo de arquivos
export const limitFileList = (
  fileList: FileList | null,
  maxFiles: number
): FileList => {
  const files = fileListToArray(fileList);
  const limited = files.slice(0, maxFiles);
  return arrayToFileList(limited);
};

// Obtém tamanho total de um FileList em bytes
export const getTotalFileListSize = (fileList: FileList | null): number => {
  const files = fileListToArray(fileList);
  return files.reduce((total, file) => total + file.size, 0);
};

// Verifica se FileList está vazio
export const isFileListEmpty = (fileList: FileList | null): boolean => {
  return !fileList || fileList.length === 0;
};

// Obtém contagem de arquivos em FileList
export const getFileListCount = (fileList: FileList | null): number => {
  return fileList?.length ?? 0;
};