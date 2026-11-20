import React, { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";
import Pagination from "@/shared/components/navigation/pagination/BasePagination";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { formatReportCell } from "@/features/reports/helpers/formatReportCell";
import type { ReportFormatType } from "@/features/reports/types/report.types";
import type { ReportContent, ReportPart } from "@/features/reports/types/reportContent.types";
import styles from "./ReportContentPreview.module.scss";

const TABLE_PAGE_SIZE = 8;

// O CSV não carrega gráficos (o renderizador os omite) — a prévia segue o arquivo.
const CHART_TYPES: ReadonlyArray<ReportPart["type"]> = ["barChart", "columnChart", "scatterChart"];

type TablePart = Extract<ReportPart, { type: "table" }>;

const TablePartView: React.FC<{ part: TablePart }> = ({ part }) => {
  const [page, setPage] = useState(1);
  const { search, debouncedSearch, onSearchChange } = useSearchInput();
  const term = debouncedSearch.trim().toLocaleLowerCase("pt-BR");

  // Busca em qualquer coluna, pelo texto exibido; guarda o índice original (destaque/total apontam para ele).
  const matches = useMemo(() => {
    const indexed = part.rows.map((row, index) => ({ row, index }));
    if (!term) return indexed;
    return indexed.filter(({ row }) =>
      part.columns.some((column) =>
        String(formatReportCell(row[column.key] ?? null, column.kind) ?? "").toLocaleLowerCase("pt-BR").includes(term),
      ),
    );
  }, [part, term]);
  useEffect(() => setPage(1), [term]);

  const total = matches.length;
  const totalPages = Math.max(1, Math.ceil(total / TABLE_PAGE_SIZE));
  const start = (Math.min(page, totalPages) - 1) * TABLE_PAGE_SIZE;
  const visible = matches.slice(start, start + TABLE_PAGE_SIZE);
  const highlight = new Set(part.highlightRows);
  const totals = new Set(part.totalRows);

  return (
    <div className={styles.tableBlock}>
      {part.rows.length > TABLE_PAGE_SIZE && (
        <SearchDynamicInputField
          value={search}
          onChange={onSearchChange}
          placeholder="Buscar na tabela..."
          variant="outlined"
          inputSize="sm"
          showClear
        />
      )}
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {part.columns.map((column) => (
                <th key={column.key} className={styles[column.align ?? (column.kind && column.kind !== "text" ? "right" : "left")]}>
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map(({ row, index: rowIndex }) => {
              return (
                <tr key={rowIndex} className={clsx(highlight.has(rowIndex) && styles.rowHighlight, totals.has(rowIndex) && styles.rowTotal)}>
                  {part.columns.map((column) => (
                    <td key={column.key} className={styles[column.align ?? (column.kind && column.kind !== "text" ? "right" : "left")]}>
                      {formatReportCell(row[column.key] ?? null, column.kind)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={styles.tableFooter}>
        <span className={styles.rowCount}>
          {total === 0 ? (term ? "Nenhuma linha encontrada" : "Nenhuma linha") : `Mostrando ${start + 1}–${start + visible.length} de ${total} ${total === 1 ? "linha" : "linhas"}`}
        </span>
        {totalPages > 1 && (
          <Pagination currentPage={Math.min(page, totalPages)} totalPages={totalPages} onPageChange={setPage} size="sm" variant="primary" />
        )}
      </div>
    </div>
  );
};

const ScatterChart: React.FC<{ part: Extract<ReportPart, { type: "scatterChart" }> }> = ({ part }) => {
  const width = 320;
  const height = 200;
  const pad = 28;
  const xMax = part.xMax ?? Math.max(1, ...part.points.map((point) => point.x));
  const yMax = part.yMax ?? Math.max(1, ...part.points.map((point) => point.y));

  return (
    <svg className={styles.scatter} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={part.title ?? "Gráfico de dispersão"}>
      <line x1={pad} y1={height - pad} x2={width - 8} y2={height - pad} className={styles.axis} />
      <line x1={pad} y1={8} x2={pad} y2={height - pad} className={styles.axis} />
      {part.points.map((point) => (
        <circle
          key={`${point.label}-${point.x}-${point.y}`}
          cx={pad + (point.x / xMax) * (width - pad - 8)}
          cy={height - pad - (point.y / yMax) * (height - pad - 8)}
          r={4}
          className={styles.dot}
        >
          <title>{`${point.label} — ${formatReportCell(point.x, "score")} · ${formatReportCell(point.y, "score")}`}</title>
        </circle>
      ))}
      <text x={width / 2} y={height - 6} className={styles.axisLabel} textAnchor="middle">
        {part.xLabel}
      </text>
      <text x={10} y={height / 2} className={styles.axisLabel} textAnchor="middle" transform={`rotate(-90 10 ${height / 2})`}>
        {part.yLabel}
      </text>
    </svg>
  );
};

const PartView: React.FC<{ part: ReportPart }> = ({ part }) => {
  switch (part.type) {
    case "heading":
      return <h5 className={styles.heading}>{part.text}</h5>;

    case "keyValue":
      return (
        <dl className={styles.keyValue}>
          {part.entries.map((entry) => (
            <div key={entry.label} className={styles.keyValueItem}>
              <dt>{entry.label}</dt>
              <dd>{formatReportCell(entry.value, entry.kind)}</dd>
            </div>
          ))}
        </dl>
      );

    case "table":
      return <TablePartView part={part} />;

    case "paragraphs":
      return (
        <div className={styles.paragraphs}>
          {part.items.map((item, index) => (
            <p key={index}>{item}</p>
          ))}
        </div>
      );

    case "note":
      return <p className={clsx(styles.note, part.tone === "info" && styles.noteInfo)}>{part.text}</p>;

    case "barChart":
      return (
        <figure className={styles.chart}>
          {part.title && <figcaption>{part.title}</figcaption>}
          {part.items.map((item) => (
            <div key={item.label} className={styles.barRow}>
              <span className={styles.barLabel} title={item.label}>
                {item.label}
              </span>
              <span className={styles.barTrack}>
                <span className={styles.barFill} style={{ width: `${item.max > 0 ? Math.min(100, (item.value / item.max) * 100) : 0}%` }} />
              </span>
              <span className={styles.barValue}>{formatReportCell(item.value, part.valueKind)}</span>
            </div>
          ))}
        </figure>
      );

    case "columnChart": {
      const peak = Math.max(1, ...part.bins.map((bin) => bin.value));
      return (
        <figure className={styles.chart}>
          {part.title && <figcaption>{part.title}</figcaption>}
          <div className={styles.columns} role="img" aria-label={`${part.yLabel} por ${part.xLabel}`}>
            {part.bins.map((bin) => (
              <div key={bin.label} className={styles.column}>
                <span className={styles.columnValue}>{formatReportCell(bin.value, "integer")}</span>
                <span className={styles.columnBar} style={{ height: `${(bin.value / peak) * 100}%` }} />
                <span className={styles.columnLabel}>{bin.label}</span>
              </div>
            ))}
          </div>
          <span className={styles.axisCaption}>
            {part.yLabel} × {part.xLabel}
          </span>
        </figure>
      );
    }

    case "scatterChart":
      return (
        <figure className={styles.chart}>
          {part.title && <figcaption>{part.title}</figcaption>}
          <ScatterChart part={part} />
        </figure>
      );
  }
};

interface ReportContentPreviewProps {
  content: ReportContent;
  format: ReportFormatType;
}

// Prévia REAL do relatório: renderiza o mesmo `ReportContent` que os renderizadores (CSV/PDF/XLSX/Word) formataram na
// geração — uma seção por aba, igual à ordem do arquivo. Não é uma estimativa de como o arquivo "deve" ficar.
const ReportContentPreview: React.FC<ReportContentPreviewProps> = ({ content, format }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sections = content.sections;
  const active = sections[Math.min(activeIndex, sections.length - 1)];

  // Reabre na 1ª seção quando troca de relatório.
  useEffect(() => setActiveIndex(0), [content]);

  const parts = useMemo(
    () => (format === "csv" ? (active?.parts ?? []).filter((part) => !CHART_TYPES.includes(part.type)) : (active?.parts ?? [])),
    [active, format],
  );

  if (!active) return <p className={styles.note}>Este relatório não tem seções para exibir.</p>;

  return (
    <div className={styles.preview}>
      {sections.length > 1 && (
        <HorizontalScrollSlider>
          <div className={styles.chips} role="tablist" aria-label="Seções do relatório">
            {sections.map((section, index) => (
              <button
                key={`${section.id}-${index}`}
                type="button"
                role="tab"
                aria-selected={section === active}
                className={clsx(styles.chip, section === active && styles.chipActive)}
                onClick={() => setActiveIndex(index)}
              >
                {section.title}
              </button>
            ))}
          </div>
        </HorizontalScrollSlider>
      )}

      <section className={styles.section} role="tabpanel" aria-label={active.title}>
        {sections.length === 1 && <h4 className={styles.sectionTitle}>{active.title}</h4>}
        {active.description && <p className={styles.sectionDescription}>{active.description}</p>}
        {parts.map((part, index) => (
          // A paginação da tabela é estado local — a chave inclui a seção pra voltar à página 1 ao trocar de aba.
          <PartView key={`${active.id}-${index}`} part={part} />
        ))}
      </section>
    </div>
  );
};

export default ReportContentPreview;
