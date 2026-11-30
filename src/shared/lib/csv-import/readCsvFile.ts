import Papa from "papaparse";
import { nameKey } from "@shared/utils/string/nameKey";
import { CsvImportError, type ImportColumn, type ImportRecord, type ParsedImportFile } from "./types";

export const CSV_MAX_BYTES = 1024 * 1024;

/**
 * UTF-8 (com/sem BOM) é o padrão; o Excel em pt-BR salva "CSV" em Windows-1252,
 * que quebra o UTF-8 estrito — aí cai no 1252 e os acentos voltam.
 */
export function decodeCsvBytes(buffer: ArrayBuffer): string {
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
  } catch {
    text = new TextDecoder("windows-1252").decode(buffer);
  }
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

const headerKey = (header: string) => nameKey(header.replace(/[*_]/g, " "));

/**
 * Texto CSV → registros mapeados pelas colunas. Separador `;` ou `,`
 * autodetectado; linhas totalmente vazias são puladas sem perder a numeração.
 */
export function parseCsvText<K extends string>(text: string, columns: readonly ImportColumn<K>[]): ParsedImportFile<K> {
  const parsed = Papa.parse<string[]>(text, { delimitersToGuess: [";", ",", "\t"] });
  const [headerRow, ...dataRows] = parsed.data;
  if (!headerRow || headerRow.every((h) => !h.trim())) throw new CsvImportError("O arquivo está vazio.");

  const headers = headerRow.map((h) => h.trim());
  const indexByKey = new Map<K, number>();
  const fileWarnings: string[] = [];

  headers.forEach((header, index) => {
    if (!header) return;
    const key = headerKey(header);
    const column = columns.find((c) => [c.label, ...(c.aliases ?? [])].some((name) => headerKey(name) === key));
    if (!column) fileWarnings.push(`Coluna "${header}" não é reconhecida e será ignorada.`);
    else if (indexByKey.has(column.key)) fileWarnings.push(`Coluna "${header}" repetida; vale a primeira.`);
    else indexByKey.set(column.key, index);
  });

  const missing = columns.filter((c) => c.required && !indexByKey.has(c.key)).map((c) => `"${c.label}"`);
  if (missing.length) {
    throw new CsvImportError(
      `Coluna obrigatória ausente: ${missing.join(", ")}. Confira o cabeçalho ou baixe o modelo.`,
    );
  }

  const records: ImportRecord<K>[] = [];
  dataRows.forEach((cells, i) => {
    if (cells.every((cell) => !cell.trim())) return;
    const values = {} as Record<K, string>;
    for (const column of columns) {
      const index = indexByKey.get(column.key);
      values[column.key] = index === undefined ? "" : (cells[index] ?? "").trim();
    }
    records.push({ line: i + 2, values, cells });
  });

  if (records.length === 0) throw new CsvImportError("O arquivo não tem nenhuma linha além do cabeçalho.");
  return { headers, records, fileWarnings };
}

/** Lê os bytes reportando o andamento (0–100) quando pedido. */
const readBytes = (file: File, onProgress?: (percent: number) => void) =>
  !onProgress
    ? file.arrayBuffer()
    : new Promise<ArrayBuffer>((resolve, reject) => {
        const reader = new FileReader();
        reader.onprogress = (event) => {
          if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
        };
        reader.onload = () => resolve(reader.result as ArrayBuffer);
        reader.onerror = () => reject(new CsvImportError("Não foi possível ler o arquivo."));
        reader.readAsArrayBuffer(file);
      });

export async function readCsvFile<K extends string>(
  file: File,
  columns: readonly ImportColumn<K>[],
  onProgress?: (percent: number) => void,
) {
  if (!/\.csv$/i.test(file.name)) {
    throw new CsvImportError("Envie um arquivo .csv (no Excel: Salvar como → CSV).");
  }
  if (file.size > CSV_MAX_BYTES) throw new CsvImportError("O arquivo passa de 1 MB.");
  return parseCsvText(decodeCsvBytes(await readBytes(file, onProgress)), columns);
}

/** Célula com várias entradas ("Matemática | Física"). */
export const splitList = (value: string, separators = /[|;]/) =>
  value
    .split(separators)
    .map((part) => part.trim().replace(/\s+/g, " "))
    .filter(Boolean);
