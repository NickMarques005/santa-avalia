// Dados de exemplo da prévia — fixos e ilustrativos (o relatório real vem do
// backend). Cada peça do catálogo (reportBlockCatalog.ts) mapeia pra um tipo
// de widget genérico; ids compartilhados entre tipos usam o mesmo widget.
export type PreviewWidgetKind =
  | "bars"
  | "columns"
  | "quote"
  | "table"
  | "list"
  | "chip"
  | "scatter";

export const PREVIEW_BLOCK_KIND: Record<string, PreviewWidgetKind> = {
  answers_breakdown: "list",
  section_breakdown: "bars",
  form_average_comparison: "chip",
  evaluator_feedback: "quote",
  per_evaluator_grades: "table",
  evaluations_detail: "list",
  evaluations_list: "list",
  criteria_comparison: "table",
  std_deviation: "chip",
  outliers: "chip",
  event_average_comparison: "chip",
  presentation_average_comparison: "chip",
  form_grades: "table",
  evaluation_time: "chip",
  attention_flag: "chip",
  score_chart: "columns",
  project_ranking: "table",
  score_distribution_chart: "columns",
  evaluator_participation: "bars",
  unevaluated_projects: "list",
  discipline_breakdown: "table",
  top_n_highlight: "table",
  scatter_chart: "scatter",
};

export interface PreviewRow {
  label: string;
  value: string;
}

export interface PreviewBar {
  label: string;
  value: string;
  ratio: number; // 0..1
}

export const PREVIEW_CRITERIA_BARS: PreviewBar[] = [
  { label: "Inovação", value: "9,2", ratio: 0.92 },
  { label: "Viabilidade", value: "8,7", ratio: 0.87 },
  { label: "Impacto", value: "8,1", ratio: 0.81 },
  { label: "Apresentação", value: "9,0", ratio: 0.9 },
];

export const PREVIEW_PARTICIPATION_BARS: PreviewBar[] = [
  { label: "Maria S.", value: "8/8", ratio: 1 },
  { label: "João P.", value: "6/8", ratio: 0.75 },
  { label: "Ana L.", value: "5/8", ratio: 0.62 },
];

export const PREVIEW_PROJECT_COLUMNS = [0.92, 0.84, 0.76, 0.88, 0.71];
export const PREVIEW_PROJECT_COLUMN_LABELS = ["A", "B", "C", "D", "E"];
export const PREVIEW_HISTOGRAM_COLUMNS = [0.2, 0.38, 0.62, 1, 0.78, 0.42];
export const PREVIEW_HISTOGRAM_LABELS = ["0–2", "2–4", "4–6", "6–8", "8–9", "9–10"];

export const PREVIEW_SCATTER_POINTS: Array<[number, number]> = [
  [14, 70],
  [30, 52],
  [46, 62],
  [58, 34],
  [72, 44],
  [86, 22],
];

export const PREVIEW_TABLES: Record<string, PreviewRow[]> = {
  per_evaluator_grades: [
    { label: "Avaliador A", value: "8,8" },
    { label: "Avaliador B", value: "8,4" },
    { label: "Avaliador C", value: "8,7" },
  ],
  project_ranking: [
    { label: "1º Projeto Exemplo A", value: "9,1" },
    { label: "2º Projeto Exemplo B", value: "8,7" },
    { label: "3º Projeto Exemplo C", value: "8,2" },
  ],
  discipline_breakdown: [
    { label: "Biologia", value: "8,9" },
    { label: "Física", value: "8,4" },
    { label: "Química", value: "8,1" },
  ],
  criteria_comparison: [
    { label: "Projeto Exemplo A · Metodologia", value: "92%" },
    { label: "Projeto Exemplo B · Metodologia", value: "85%" },
    { label: "Projeto Exemplo C · Metodologia", value: "78%" },
  ],
  form_grades: [
    { label: "Banca · peso 60%", value: "5,4" },
    { label: "Pôster · peso 40%", value: "3,2" },
    { label: "Nota final", value: "8,6" },
  ],
  top_n_highlight: [
    { label: "1º Projeto Exemplo A", value: "9,1" },
    { label: "2º Projeto Exemplo B", value: "8,7" },
    { label: "3º Projeto Exemplo C", value: "8,2" },
    { label: "4º Projeto Exemplo D", value: "8,0" },
  ],
};

export const PREVIEW_LISTS: Record<string, PreviewRow[]> = {
  answers_breakdown: [
    { label: "Q1 · Relevância do tema", value: "9,0" },
    { label: "Q2 · Metodologia", value: "8,5" },
    { label: "Q3 · Clareza da apresentação", value: "8,0" },
  ],
  evaluations_list: [
    { label: "Projeto Exemplo A · Avaliador A", value: "8,8" },
    { label: "Projeto Exemplo A · Avaliador B", value: "8,4" },
    { label: "Projeto Exemplo B · Avaliador A", value: "8,7" },
  ],
  evaluations_detail: [
    { label: "Avaliação 1 · Avaliador A", value: "8,8" },
    { label: "Avaliação 2 · Avaliador B", value: "8,4" },
    { label: "Avaliação 3 · Avaliador C", value: "8,7" },
  ],
  unevaluated_projects: [
    { label: "Projeto Exemplo D", value: "Sem avaliação" },
    { label: "Projeto Exemplo H", value: "Sem avaliação" },
  ],
};

export const PREVIEW_CHIPS: Record<string, { text: string; tone: "neutral" | "warning" }> = {
  form_average_comparison: { text: "+0,4 em relação à média do formulário", tone: "neutral" },
  std_deviation: { text: "Desvio padrão entre avaliadores: 0,42", tone: "neutral" },
  outliers: { text: "1 avaliação destoante identificada", tone: "warning" },
  event_average_comparison: { text: "+0,6 acima da média do evento", tone: "neutral" },
  presentation_average_comparison: { text: "+0,6 acima da média da apresentação", tone: "neutral" },
  evaluation_time: { text: "Tempo médio por avaliação: 9min 40s", tone: "neutral" },
  attention_flag: { text: "Nota abaixo da média configurada do formulário", tone: "warning" },
};

export const PREVIEW_QUOTE = {
  text: "O projeto apresenta uma proposta muito relevante, com boa aplicação prática e uso adequado da tecnologia.",
  author: "Maria Silva",
  role: "Avaliadora",
};

export const PREVIEW_RANKED_TABLE = [
  { name: "Projeto Exemplo A", grade: "9,1", deviation: "0,3", count: "5" },
  { name: "Projeto Exemplo B", grade: "8,7", deviation: "0,5", count: "5" },
  { name: "Projeto Exemplo C", grade: "8,2", deviation: "0,4", count: "4" },
];

// Planilha de exemplo (XLSX/CSV): aba/seção "Resumo" (campo/valor) + uma tabela. Mesmos rótulos dos arquivos reais.
export const PREVIEW_SHEET_SUMMARY = [
  ["Evento", "Semana da Engenharia 2026"],
  ["Projetos", "10"],
  ["Avaliadores", "5"],
  ["Avaliações concluídas", "100%"],
];

export const PREVIEW_SHEET_TABLE_COLUMNS = ["Projeto", "Nota", "Percentual", "Avaliações"];

export const PREVIEW_SHEET_TABLE_ROWS = [
  ["Projeto Exemplo A", "9,10", "91%", "5"],
  ["Projeto Exemplo B", "8,70", "87%", "5"],
  ["Projeto Exemplo C", "8,20", "82%", "4"],
];
