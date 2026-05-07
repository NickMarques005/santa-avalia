/**
 * buildExportFilename.ts
 *
 * Utilitário para gerar nomes de arquivo consistentes em toda a aplicação.
 *
 * Padrão: {slug}-{contexto?}-{data}
 * Exemplo: "evento--relatorio-2026-07-30"
 */

import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface BuildFilenameOptions {
  // Entidade principal: "usuarios", "projetos", "formulario", etc.
  entity: string;
  // Contexto adicional opcional: "lixeira", "ativos", nome do evento
  context?: string;
  // Sufixo descritivo: "relatorio", "respostas", "ranking"
  suffix?: string;
  // Data de referência (default: agora)
  date?: Date;
}

/**
 * Remove acentos e caracteres especiais para o nome do arquivo.
 */
const slugify = (str: string | undefined): string => {
  if (!str) return "";
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

export const buildExportFilename = ({
  entity,
  context,
  suffix,
  date = new Date(),
}: BuildFilenameOptions): string => {
  const dateStr = format(date, "yyyy-MM-dd", { locale: ptBR });
  const parts = [entity, context, suffix, dateStr].filter(Boolean).map(slugify);
  return parts.join("-");
};

/**
 * Gera a string de metadado para a linha superior das sheets.
 * Ex: "Exportado em 30/04/2025 às 14:32 · 5 registros"
 */
export const buildMetaRow = (count: number, date = new Date()): string => {
  const dateStr = format(date, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
  return `Exportado em ${dateStr} · ${count} registro${count !== 1 ? "s" : ""}`;
};
