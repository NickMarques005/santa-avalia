// Verifica se um texto contém uma substring (case-sensitive)
export const containsText = (value: string, searchText: string): boolean => {
  if (!value || !searchText) {
    return false;
  }
  return value.includes(searchText);
};

// Verifica se um texto contém uma substring (case-insensitive)
export const containsTextIgnoreCase = (
  value: string,
  searchText: string
): boolean => {
  if (!value || !searchText) {
    return false;
  }
  return value.toLowerCase().includes(searchText.toLowerCase());
};

// Verifica se um texto NÃO contém uma substring
export const notContainsText = (value: string, searchText: string): boolean => {
  return !containsText(value, searchText);
};

// Verifica o comprimento de um texto
export const isLengthValid = (
  value: string,
  minLength?: number,
  maxLength?: number
): boolean => {
  const length = value ? value.length : 0;

  if (minLength !== undefined && length < minLength) {
    return false;
  }

  if (maxLength !== undefined && length > maxLength) {
    return false;
  }

  return true;
};

// Verifica se um texto tem pelo menos X caracteres
export const hasMinimumLength = (value: string, minChars: number): boolean => {
  const length = value ? value.length : 0;
  return length >= minChars;
};

// Verifica se um texto tem no máximo X caracteres
export const hasMaximumLength = (value: string, maxChars: number): boolean => {
  const length = value ? value.length : 0;
  return length <= maxChars;
};

// Remove espaços em branco do início e fim de um texto
export const trimText = (value: string): string => {
  return value ? value.trim() : "";
};

// Verifica se um texto está vazio ou contém apenas espaços
export const isEmptyOrWhitespace = (value: string): boolean => {
  return !value || value.trim().length === 0;
};