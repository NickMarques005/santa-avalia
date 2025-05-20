/**
 * Converte ISO String para objeto Date
 */
export const isoStringToDate = (isoString: string): Date => new Date(isoString);

/**
 * Converte objeto Date para ISO String
 */
export const dateToIsoString = (date: Date): string => date.toISOString();