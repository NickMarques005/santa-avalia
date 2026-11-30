import { CSSProperties, ReactNode } from "react";
import { LuLandmark, LuPlus } from "react-icons/lu";
import styles from "./ReportSheets.module.scss";
import { RESULTS_CRITERIA, RESULTS_CRITERION_AVERAGES, RESULTS_EVENT, RESULTS_RANKING } from "../../constants/resultsData";
import { barFill, formatGrade } from "../../helpers/ranking";

type SheetFormat = "pdf" | "xlsx" | "docx";

interface SheetBadgeProps {
  format: SheetFormat;
}

interface InstitutionProps {
  children?: ReactNode;
}

const FOOTER = "Gerado pelo Santa Avalia · Página 1 de 4";

// Etiqueta genérica do formato no canto (sem logo oficial)
const SheetBadge = ({ format }: SheetBadgeProps) => (
  <span className={`${styles.badge} ${styles[format]}`}>{format.toUpperCase()}</span>
);

// Cabeçalho com a logo da instituição (genérica) e, no PDF, o título à direita
const Institution = ({ children }: InstitutionProps) => (
  <div className={styles.institution}>
    <LuLandmark className={styles.institutionIcon} />
    <span>Sua instituição</span>
    {children}
  </div>
);

export const PdfSheet = () => (
  <div className={`${styles.sheet} ${styles.pdfSheet}`}>
    <SheetBadge format="pdf" />
    <Institution>
      <span className={styles.pdfTitle}>Relatório do evento</span>
    </Institution>
    <span className={styles.meta}>
      {RESULTS_EVENT.name} · {RESULTS_EVENT.evaluators} avaliadores
    </span>

    <span className={styles.sectionBar}>Ranking geral</span>
    <table className={styles.pdfTable}>
      <thead>
        <tr>
          <th>Posição</th>
          <th>Projeto</th>
          <th>Nota final</th>
        </tr>
      </thead>
      <tbody>
        {RESULTS_RANKING.map((project) => (
          <tr key={project.name}>
            <td>{project.position}</td>
            <td>{project.name}</td>
            <td>{formatGrade(project.grade)}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <span className={styles.subheading}>Média do evento por critério</span>
    <ul className={styles.criteria}>
      {RESULTS_CRITERION_AVERAGES.map((criterion) => (
        <li key={criterion.id} className={styles.criterion}>
          <span>{criterion.label}</span>
          <span className={styles.criterionBar} style={{ "--fill": barFill(criterion.average) } as CSSProperties} />
          <span className={styles.criterionValue}>{formatGrade(criterion.average)}</span>
        </li>
      ))}
    </ul>

    <span className={styles.footer}>{FOOTER}</span>
  </div>
);

const COLUMNS = ["A", "B", "C", "D", "E", "F"];

export const XlsxSheet = () => (
  <div className={`${styles.sheet} ${styles.xlsxSheet}`}>
    <SheetBadge format="xlsx" />
    <div className={styles.windowBar}>
      <i />
      <i />
      <i />
    </div>

    <table className={styles.grid}>
      <thead>
        <tr className={styles.columnLetters}>
          <th />
          {COLUMNS.map((letter) => (
            <th key={letter}>{letter}</th>
          ))}
        </tr>
        <tr className={styles.gridHead}>
          <th className={styles.rowNumber}>1</th>
          <th>Projeto</th>
          {RESULTS_CRITERIA.map((criterion) => (
            <th key={criterion.id}>
              {criterion.label}
              <small>(peso {criterion.weight})</small>
            </th>
          ))}
          <th className={styles.finalHead}>
            Nota
            <small>final</small>
          </th>
        </tr>
      </thead>
      <tbody>
        {RESULTS_RANKING.map((project, index) => (
          <tr key={project.name}>
            <th className={styles.rowNumber}>{index + 2}</th>
            <td className={styles.projectCell}>{project.name}</td>
            {RESULTS_CRITERIA.map((criterion) => (
              <td key={criterion.id}>{formatGrade(project.scores[criterion.id])}</td>
            ))}
            <td className={styles.finalCell}>{formatGrade(project.grade)}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <div className={styles.tabs}>
      <span className={styles.tabActive}>Ranking</span>
      <span>Por critério</span>
      <span>Avaliadores</span>
      <LuPlus />
    </div>
  </div>
);

// Gráfico de barras do DOCX, em unidades do viewBox
const CHART = { width: 260, height: 120, base: 100, barWidth: 30, minHeight: 34, range: 52 };

export const DocxSheet = () => {
  const [first, second, third] = RESULTS_RANKING;
  const gap = (CHART.width - 20 - RESULTS_RANKING.length * CHART.barWidth) / RESULTS_RANKING.length;

  return (
    <div className={`${styles.sheet} ${styles.docxSheet}`}>
      <SheetBadge format="docx" />
      <Institution />
      <span className={styles.docxTitle}>Relatório do evento</span>
      <span className={styles.docxEvent}>{RESULTS_EVENT.name}</span>

      <span className={styles.sectionBar}>Resumo</span>
      <p className={styles.paragraph}>
        A {RESULTS_EVENT.name} teve {RESULTS_RANKING.length} projetos avaliados por{" "}
        {RESULTS_EVENT.evaluators} avaliadores. O projeto {first.name} obteve a maior nota ponderada (
        {formatGrade(first.grade)}), seguido por {second.name} ({formatGrade(second.grade)}) e{" "}
        {third.name} ({formatGrade(third.grade)}).
      </p>

      <span className={styles.subheading}>Nota final por projeto</span>
      <svg className={styles.chart} viewBox={`0 0 ${CHART.width} ${CHART.height + 14}`}>
        <defs>
          <linearGradient id="results-docx-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8304a" />
            <stop offset="100%" stopColor="#8e1830" />
          </linearGradient>
        </defs>
        <line x1="10" y1="10" x2="10" y2={CHART.base} className={styles.chartAxis} />
        <line x1="10" y1={CHART.base} x2={CHART.width - 6} y2={CHART.base} className={styles.chartAxis} />
        {RESULTS_RANKING.map((project, index) => {
          const height = CHART.minHeight + barFill(project.grade) * CHART.range;
          const x = 20 + gap / 2 + index * (CHART.barWidth + gap);
          const center = x + CHART.barWidth / 2;
          return (
            <g key={project.name}>
              <rect x={x} y={CHART.base - height} width={CHART.barWidth} height={height} rx="2" fill="url(#results-docx-bar)" />
              <text x={center} y={CHART.base - height - 4} className={styles.chartValue}>
                {formatGrade(project.grade)}
              </text>
              <text x={center} y={CHART.base + 13} className={styles.chartLabel}>
                {project.position}
              </text>
            </g>
          );
        })}
      </svg>
      <span className={styles.caption}>Figura 1</span>

      <span className={styles.footer}>{FOOTER}</span>
    </div>
  );
};
