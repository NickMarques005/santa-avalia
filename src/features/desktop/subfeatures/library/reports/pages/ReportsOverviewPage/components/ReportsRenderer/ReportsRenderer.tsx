import React from "react";
import ReportsGrid from "../ReportsGrid";
import ReportsTable from "../ReportsTable";
import type { ReportsRendererProps } from "./types";

// Alterna entre grade e lista (tabela) conforme o ToggleGroup da toolbar —
// mesmos `reports`/paginação/ações, só muda a apresentação. No mobile as duas
// continuam valendo, em versão enxuta (cards 2 por linha / tabela de 3 colunas).
const ReportsRenderer: React.FC<ReportsRendererProps> = ({ view, isMobile, total, pageSize, ...listProps }) =>
  view === "list" ? (
    <ReportsTable {...listProps} total={total} pageSize={pageSize} isMobile={isMobile} />
  ) : (
    <ReportsGrid {...listProps} isMobile={isMobile} />
  );

export default ReportsRenderer;
