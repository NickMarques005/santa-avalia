import { ANSWER_SPACE_HEIGHTS, FormPrintOptions } from "@/shared/types/features/form/form-print.types";

/**
 * Gera CSS customizado para impressão de formulário
 * Baseado nas opções escolhidas pelo usuário
 */
export function generateFormPrintCSS(options: FormPrintOptions): string {
  const {
    pageSize,
    orientation,
    margins,
    answerSpaceSize,
    highlightRequiredQuestions,
  } = options;

  // Margens padrão
  const defaultMargins = pageSize === "A4" ? "16mm" : "0.75in";
  const pageMargin = margins
    ? `${margins.top} ${margins.right} ${margins.bottom} ${margins.left}`
    : defaultMargins;

  // Altura do espaço de resposta
  const answerSpaceHeight = ANSWER_SPACE_HEIGHTS[answerSpaceSize];

  return `
    /* ============================================
       CONFIGURAÇÃO DE PÁGINA
       ============================================ */
    @page {
      size: ${pageSize} ${orientation};
      margin: ${pageMargin};
    }

    /* ============================================
       RESET E BASE
       ============================================ */
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    html,
    body {
      margin: 0;
      padding: 0;
      background: #fff;
      color: #111;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    * {
      background: transparent !important;
      box-shadow: none !important;
      text-shadow: none !important;
    }

    /* ============================================
       QUEBRAS DE PÁGINA
       ============================================ */
    .page-break-before {
      page-break-before: always;
      break-before: always;
    }

    .page-break-after {
      page-break-after: always;
      break-after: always;
    }

    .avoid-break {
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .print-page-break {
      page-break-after: always;
      break-after: always;
      height: 0;
      margin: 0;
      padding: 0;
      border: none;
    }

    /* ============================================
       TIPOGRAFIA
       ============================================ */
    h1, h2, h3, h4, h5, h6 {
      page-break-after: avoid;
      break-after: avoid;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    h1 { font-size: 18pt; font-weight: 700; margin: 0 0 8pt 0; line-height: 1.3; }
    h2 { font-size: 15pt; font-weight: 600; margin: 12pt 0 6pt 0; line-height: 1.3; }
    h3 { font-size: 13pt; font-weight: 600; margin: 8pt 0 4pt 0; line-height: 1.3; }
    h4 { font-size: 12pt; font-weight: 600; margin: 6pt 0 3pt 0; line-height: 1.3; }

    p {
      margin: 0 0 6pt 0;
      orphans: 3;
      widows: 3;
    }

    /* ============================================
       IMAGENS
       ============================================ */
    img {
      max-width: 100% !important;
      height: auto !important;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    /* ============================================
       TABELAS
       ============================================ */
    table {
      width: 100%;
      border-collapse: collapse;
      page-break-inside: auto;
    }

    table thead {
      display: table-header-group;
    }

    table tbody {
      display: table-row-group;
    }

    table tr {
      page-break-inside: avoid;
      break-inside: avoid;
    }

    table th,
    table td {
      padding: 4pt 6pt;
      border: 1pt solid #ddd;
      text-align: left;
      vertical-align: top;
    }

    table th {
      font-weight: 600;
      background: #f5f5f5 !important;
    }

    /* ============================================
       HEADER
       ============================================ */
    .print-header {
      margin-bottom: 12pt;
      page-break-after: avoid;
      break-after: avoid;
    }

    .print-header-banner {
      margin-bottom: 8pt;
      max-height: 60mm;
      overflow: hidden;
    }

    .print-header-banner-image {
      width: 100%;
      height: auto;
      display: block;
    }

    .print-header-content {
      display: flex;
      align-items: flex-start;
      gap: 10pt;
    }

    .print-header-image {
      flex-shrink: 0;
      width: 40mm;
      height: 40mm;
    }

    .print-header-image-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border: 1pt solid #ddd;
    }

    .print-header-text {
      flex: 1;
    }

    .print-header-title {
      font-size: 18pt;
      font-weight: 700;
      margin: 0 0 4pt 0;
      color: #111;
    }

    .print-header-subtitle {
      font-size: 11pt;
      color: #555;
      margin: 0;
      line-height: 1.4;
    }

    /* ============================================
       FOOTER
       ============================================ */
    .print-footer {
      margin-top: 16pt;
      padding-top: 8pt;
      border-top: 1pt solid #ddd;
      font-size: 9pt;
      color: #666;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .print-footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 6pt;
    }

    .print-footer-metadata {
      display: flex;
      gap: 12pt;
      font-size: 8pt;
    }

    /* ============================================
       SEÇÕES
       ============================================ */
    .print-section {
      margin-bottom: 12pt;
    }

    .print-section-title {
      font-size: 14pt;
      color: #222;
      border-bottom: 1pt solid #ddd;
      padding-bottom: 4pt;
      margin: 0 0 8pt 0;
    }

    .print-section-description {
      font-size: 10pt;
      color: #555;
      margin: 0 0 8pt 0;
    }

    /* ============================================
       QUESTÕES
       ============================================ */
    .printable-question {
      margin-bottom: 12pt;
      padding: 8pt 0;
    }

    ${
      highlightRequiredQuestions
        ? `
    .printable-question.is-required {
      background: #fafafa !important;
      padding: 8pt;
      border-left: 2pt solid #333;
    }
    `
        : ""
    }

    .printable-question-header {
      display: flex;
      align-items: flex-start;
      gap: 6pt;
      margin-bottom: 6pt;
    }

    .printable-question-number {
      font-weight: 600;
      font-size: 11pt;
      color: #333;
      flex-shrink: 0;
      min-width: 18pt;
    }

    .printable-question-title {
      font-size: 11pt;
      font-weight: 500;
      margin: 0;
      color: #111;
      line-height: 1.4;
    }

    .printable-question-required {
      color: #d32f2f;
      font-weight: 700;
    }

    .printable-question-description {
      font-size: 9pt;
      color: #666;
      margin: 4pt 0 6pt 24pt;
      line-height: 1.4;
    }

    .printable-question-body {
      margin-left: 24pt;
    }

    /* ============================================
       ESPAÇO DE RESPOSTA
       ============================================ */
    .printable-answer-space {
      border: 1pt solid #ccc;
      border-radius: 4pt;
      padding: 6pt;
      margin-top: 6pt;
      min-height: ${answerSpaceHeight};
      background: #fafafa !important;
    }

    /* ============================================
       OPÇÕES
       ============================================ */
    .printable-options {
      display: flex;
      flex-direction: column;
      gap: 6pt;
      margin-top: 6pt;
    }

    .printable-option {
      display: flex;
      align-items: flex-start;
      gap: 6pt;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .printable-option-marker {
      flex-shrink: 0;
      width: 12pt;
      height: 12pt;
      border: 1pt solid #333;
      margin-top: 1pt;
    }

    .printable-option-marker-radio {
      border-radius: 50%;
    }

    .printable-option-marker-checkbox {
      border-radius: 2pt;
    }

    .printable-option-label {
      flex: 1;
      font-size: 10pt;
      line-height: 1.4;
    }

    /* ============================================
       ESCALAS
       ============================================ */
    .printable-scale-numbers {
      display: flex;
      gap: 8pt;
      justify-content: space-between;
      max-width: 150mm;
    }

    .printable-scale-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2pt;
    }

    .printable-scale-marker {
      width: 12pt;
      height: 12pt;
      border: 1pt solid #333;
      border-radius: 50%;
      display: block;
    }

    .printable-scale-stars {
      display: flex;
      gap: 4pt;
    }

    .printable-scale-star {
      font-size: 16pt;
      color: #333;
      line-height: 1;
    }

    /* ============================================
       GRIDS
       ============================================ */
    .printable-grid-table th,
    .printable-grid-table td {
      border: 1pt solid #ccc;
      padding: 4pt 6pt;
      text-align: center;
      vertical-align: middle;
      font-size: 9pt;
    }

    .printable-grid-marker {
      width: 10pt;
      height: 10pt;
      border: 1pt solid #333;
      display: inline-block;
    }

    .printable-grid-marker-radio {
      border-radius: 50%;
    }

    .printable-grid-marker-checkbox {
      border-radius: 2pt;
    }

    /* ============================================
       TÍTULO/DESCRIÇÃO
       ============================================ */
    .printable-title-description {
      margin-bottom: 12pt;
      padding: 8pt 0;
      border-bottom: 1pt dashed #ddd;
    }

    .printable-title-description-title {
      font-size: 13pt;
      font-weight: 600;
      margin: 0 0 4pt 0;
      color: #111;
    }

    /* ============================================
       IMAGENS
       ============================================ */
    .printable-image-img {
      max-width: 120mm;
      max-height: 100mm;
      display: inline-block;
      border: 1pt solid #ddd;
    }
  `;
}