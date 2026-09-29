import React, { useState } from "react";
import { LuFlag, LuInfo, LuQuote } from "react-icons/lu";
import styles from "./ReportPreview.module.scss";
import images from "@/shared/utils/ui/images/images";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import {
  PREVIEW_BLOCK_KIND,
  PREVIEW_CHIPS,
  PREVIEW_CRITERIA_BARS,
  PREVIEW_CSV_ROWS,
  PREVIEW_HISTOGRAM_COLUMNS,
  PREVIEW_HISTOGRAM_LABELS,
  PREVIEW_LISTS,
  PREVIEW_PARTICIPATION_BARS,
  PREVIEW_PROJECT_COLUMNS,
  PREVIEW_PROJECT_COLUMN_LABELS,
  PREVIEW_QUOTE,
  PREVIEW_RANKED_TABLE,
  PREVIEW_SCATTER_POINTS,
  PREVIEW_TABLES,
  type PreviewBar,
} from "../../constants/reportPreview.constants";
import type {
  ReportBlockDefinition,
  ReportFormatType,
  ReportType,
} from "@/features/reports/types/report.types";

interface ReportPreviewProps {
  type: ReportType;
  format: ReportFormatType;
  eventName: string;
  primaryColor: string;
  logoUrl?: string;
  blocks: ReportBlockDefinition[];
  selectedBlockIds: string[];
  topN: number;
}

const FALLBACK_LOGO = images.main_images.illustration.public_events_seahorse_illustration;

const Bars: React.FC<{ items: PreviewBar[] }> = ({ items }) => (
  <div className={styles.bars}>
    {items.map((bar) => (
      <div key={bar.label} className={styles.barRow}>
        <div className={styles.barHead}>
          <span>{bar.label}</span>
          <span className={styles.barValue}>{bar.value}</span>
        </div>
        <div className={styles.barTrack}>
          <div className={styles.barFill} style={{ width: `${bar.ratio * 100}%` }} />
        </div>
      </div>
    ))}
  </div>
);

const Columns: React.FC<{ values: number[]; labels: string[] }> = ({ values, labels }) => (
  <div className={styles.columns}>
    {values.map((value, index) => (
      <div key={labels[index]} className={styles.column}>
        <div className={styles.columnTrack}>
          <div className={styles.columnBar} style={{ height: `${value * 100}%` }} />
        </div>
        <span className={styles.columnLabel}>{labels[index]}</span>
      </div>
    ))}
  </div>
);

const Rows: React.FC<{ rows: Array<{ label: string; value: string }> }> = ({ rows }) => (
  <ul className={styles.rows}>
    {rows.map((row) => (
      <li key={row.label} className={styles.row}>
        <span>{row.label}</span>
        <span className={styles.rowValue}>{row.value}</span>
      </li>
    ))}
  </ul>
);

const Scatter: React.FC = () => (
  <div className={styles.scatter} aria-hidden="true">
    {PREVIEW_SCATTER_POINTS.map(([left, top]) => (
      <span key={`${left}-${top}`} className={styles.dot} style={{ left: `${left}%`, top: `${top}%` }} />
    ))}
  </div>
);

const renderWidget = (block: ReportBlockDefinition, topN: number): React.ReactNode => {
  switch (PREVIEW_BLOCK_KIND[block.id]) {
    case "bars":
      return (
        <Bars
          items={
            block.id === "evaluator_participation"
              ? PREVIEW_PARTICIPATION_BARS
              : PREVIEW_CRITERIA_BARS
          }
        />
      );
    case "columns":
      return block.id === "score_distribution_chart" ? (
        <Columns values={PREVIEW_HISTOGRAM_COLUMNS} labels={PREVIEW_HISTOGRAM_LABELS} />
      ) : (
        <Columns values={PREVIEW_PROJECT_COLUMNS} labels={PREVIEW_PROJECT_COLUMN_LABELS} />
      );
    case "table": {
      const rows = PREVIEW_TABLES[block.id] ?? [];
      return <Rows rows={block.id === "top_n_highlight" ? rows.slice(0, Math.min(topN, rows.length)) : rows} />;
    }
    case "list":
      return <Rows rows={PREVIEW_LISTS[block.id] ?? []} />;
    case "chip": {
      const chip = PREVIEW_CHIPS[block.id];
      if (!chip) return null;
      return (
        <span className={chip.tone === "warning" ? styles.chipWarning : styles.chip}>
          {chip.tone === "warning" ? <LuFlag size={12} /> : <LuInfo size={12} />}
          {chip.text}
        </span>
      );
    }
    case "quote":
      return (
        <blockquote className={styles.quote}>
          <LuQuote size={14} className={styles.quoteIcon} aria-hidden="true" />
          <p>{PREVIEW_QUOTE.text}</p>
          <footer>
            {PREVIEW_QUOTE.author} · {PREVIEW_QUOTE.role}
          </footer>
        </blockquote>
      );
    case "scatter":
      return <Scatter />;
    default:
      return null;
  }
};

// Conteúdo mandatório de cada tipo (RDN §2) — sempre presente na prévia.
const MandatorySample: React.FC<{ type: ReportType }> = ({ type }) => {
  if (type === "event") {
    return (
      <div className={styles.kpis}>
        {[
          ["10", "Projetos"],
          ["100%", "Concluídas"],
          ["5", "Avaliadores"],
        ].map(([value, label]) => (
          <div key={label} className={styles.kpi}>
            <span className={styles.kpiValue}>{value}</span>
            <span className={styles.kpiLabel}>{label}</span>
          </div>
        ))}
      </div>
    );
  }

  if (type === "comparative") {
    return (
      <table className={styles.rankTable}>
        <thead>
          <tr>
            <th>Projeto</th>
            <th>Nota</th>
            <th>σ</th>
            <th>Aval.</th>
          </tr>
        </thead>
        <tbody>
          {PREVIEW_RANKED_TABLE.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.grade}</td>
              <td>{row.deviation}</td>
              <td>{row.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <div className={styles.subject}>
      <div className={styles.subjectText}>
        <span className={styles.subjectName}>Projeto Exemplo A</span>
        <span className={styles.subjectMeta}>
          {type === "evaluation" ? "Avaliadora: Maria Silva" : "Equipe de 4 integrantes · Média simples"}
        </span>
      </div>
      <div className={styles.score}>
        <span className={styles.scoreLabel}>{type === "evaluation" ? "Nota total" : "Nota final"}</span>
        <span className={styles.scoreValue}>
          8,6 <small>/ 10</small>
        </span>
      </div>
    </div>
  );
};

const ReportPreview: React.FC<ReportPreviewProps> = ({
  type,
  format,
  eventName,
  primaryColor,
  logoUrl,
  blocks,
  selectedBlockIds,
  topN,
}) => {
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);
  const resolvedLogo = logoUrl?.trim() || FALLBACK_LOGO;
  const logoSrc = failedLogoUrl === resolvedLogo ? FALLBACK_LOGO : resolvedLogo;
  const isCsv = format === "csv";
  const selectedBlocks = blocks.filter(
    (block) => selectedBlockIds.includes(block.id) && !(isCsv && block.chart),
  );

  return (
    <aside className={styles.preview} aria-label="Prévia do relatório">
      <header className={styles.heading}>
        <h3 className={styles.title}>Prévia do relatório</h3>
        <p className={styles.description}>Exemplo de como o seu relatório pode ficar.</p>
      </header>

      <div className={styles.doc} style={{ "--accent": primaryColor } as React.CSSProperties}>
        {isCsv ? (
          <div className={styles.csv}>
            <table className={styles.csvTable}>
              <tbody>
                {PREVIEW_CSV_ROWS.map((row, rowIndex) => (
                  <tr key={row.join("|")} className={rowIndex === 0 ? styles.csvHead : undefined}>
                    {row.map((cell, cellIndex) => (
                      <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.csvNote}>
              CSV exporta os dados brutos em tabela — sem gráficos, cor ou logo.
            </p>
          </div>
        ) : (
          <>
            <div className={styles.band}>
              <span className={styles.logoBox}>
                <img
                  src={logoSrc}
                  alt=""
                  className={styles.logo}
                  onError={() => setFailedLogoUrl(resolvedLogo)}
                />
              </span>
              <div className={styles.bandText}>
                <span className={styles.bandTitle}>{eventName}</span>
                <span className={styles.bandSubtitle}>Relatório de {TYPE_CONFIG[type].label}</span>
              </div>
            </div>

            <div className={styles.docBody}>
              <MandatorySample type={type} />

              {selectedBlocks.map((block) => (
                <section key={block.id} className={styles.widget}>
                  <h4 className={styles.widgetTitle}>
                    {block.id === "top_n_highlight" ? `Top ${topN} — ${block.label}` : block.label}
                  </h4>
                  {renderWidget(block, topN)}
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </aside>
  );
};

export default ReportPreview;
