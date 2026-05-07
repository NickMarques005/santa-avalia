/**
 * Utilitários de slug para eventos, projetos e outros recursos públicos.
 *
 * Padrão adotado: /:id/:slug
 *
 * O ID é o segmento de lookup — o slug é puramente decorativo/SEO.
 * O backend faz o lookup por `params.id`, ignorando o slug.
 * Se o nome mudar, o slug muda, mas o link antigo com o mesmo ID
 * ainda pode ser redirecionado via 301.
 */

/**
 * Converte uma string arbitrária em slug URL-safe.
 * Remove acentos, caracteres especiais e normaliza espaços.
 *
 * @example
 * slugify("Feira de Ciências 2024!") → "feira-de-ciencias-2024"
 * slugify("TCC — Eng. de Software") → "tcc-eng-de-software"
 */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Monta o slug decorativo a partir do nome do recurso.
 * Usado apenas para o segmento /:slug na URL — o ID é passado separadamente.
 *
 * @example
 * buildSlug("Sistema de IA para Diagnóstico")
 * → "sistema-de-ia-para-diagnostico"
 */
export function buildSlug(name: string): string {
  return slugify(name);
}