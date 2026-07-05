/**
 * Retorna as iniciais de um nome para uso em avatares.
 * - 1 palavra  - primeira letra maiúscula ("Ana" → "A")
 * - 2+ palavras - primeira letra de cada uma das duas primeiras
 */
export function getInitials(name?: string | null): string {
  if (!name?.trim()) return "?";

  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();

  return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
}