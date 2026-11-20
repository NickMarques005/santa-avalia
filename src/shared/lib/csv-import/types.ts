export type ImportColumn<K extends string = string> = {
  key: K;
  /** nome canônico, usado no modelo e no CSV de erros */
  label: string;
  /** variações aceitas no cabeçalho (comparadas por nameKey) */
  aliases?: string[];
  required?: boolean;
};

/** Linha do CSV já mapeada pelas colunas; `line` é a linha no arquivo (cabeçalho = 1). */
export type ImportRecord<K extends string = string> = {
  line: number;
  values: Record<K, string>;
  /** células originais, na ordem do cabeçalho — vão intactas para o CSV de erros */
  cells: string[];
};

export type ImportIssue = {
  line: number;
  level: "error" | "warning";
  message: string;
  column?: string;
};

export type ParsedImportFile<K extends string = string> = {
  headers: string[];
  records: ImportRecord<K>[];
  /** problemas do arquivo inteiro (ex.: colunas desconhecidas) */
  fileWarnings: string[];
};

/** Erro que impede ler o arquivo (vazio, grande demais, sem coluna obrigatória…). */
export class CsvImportError extends Error {}
