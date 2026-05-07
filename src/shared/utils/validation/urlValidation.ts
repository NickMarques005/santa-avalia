// Verifica se uma string é uma URL válida
export const isValidUrl = (value: string): boolean => {
  if (!value || typeof value !== "string") {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

// Verifica se uma string é uma URL válida (qualquer protocolo)
export const isValidUrlAnyProtocol = (value: string): boolean => {
  if (!value || typeof value !== "string") {
    return false;
  }

  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};

// Extrai o domínio de uma URL
export const extractDomain = (url: string): string | null => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch {
    return null;
  }
};