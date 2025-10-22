export type BadgeValue = number | null | undefined;

/**
 * Mapa genérico de badges, chave string para permitir múltiplos
 */
export type BadgeMeta = Record<string, BadgeValue>;