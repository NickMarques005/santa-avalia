// Testa se um valor contém um padrão regex
export const testRegexPattern = (value: string, pattern: string): boolean => {
  if (!value || !pattern) {
    return false;
  }

  try {
    const regex = new RegExp(pattern);
    return regex.test(value);
  } catch (error) {
    console.error("Regex pattern inválido:", error);
    return false;
  }
};

// Verifica se um valor corresponde exatamente ao padrão regex (match completo)
export const matchesFullPattern = (value: string, pattern: string): boolean => {
  if (!value || !pattern) {
    return false;
  }

  try {
    const regex = new RegExp(`^${pattern}$`);
    return regex.test(value);
  } catch (error) {
    console.error("Regex pattern inválido:", error);
    return false;
  }
};

// Valida se um padrão regex é válido
export const isValidRegexPattern = (pattern: string): boolean => {
  if (!pattern) {
    return false;
  }

  try {
    new RegExp(pattern);
    return true;
  } catch {
    return false;
  }
};

// Extrai matches de um padrão regex em um valor
export const extractMatches = (value: string, pattern: string): string[] => {
  if (!value || !pattern) {
    return [];
  }

  try {
    const regex = new RegExp(pattern, "g");
    const matches = value.match(regex);
    return matches || [];
  } catch (error) {
    console.error("Erro ao extrair matches:", error);
    return [];
  }
};