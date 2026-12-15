import { CSSProperties } from "react";
import { LuAward, LuStar, LuTrophy } from "react-icons/lu";
import styles from "./ReportsScene.module.scss";
import IllustrationBackdrop from "../../components/IllustrationBackdrop";
import FloatingCard from "../../components/FloatingCard";
import { REPORTS_MOCK } from "../../../../constants/showcaseIllustrationMocks";

const { event, criteria, distribution, mean, meanLabel, awards, delta, exports } = REPORTS_MOCK;

// Mesmos ícones da premiação na seção de Resultados
const AWARD_ICON = { trophy: LuTrophy, star: LuStar, ribbon: LuAward };

const pct = (value: number) => `${value * 100}%`;

// A média cai entre as colunas das notas: centro da coluna da nota + a fração
const firstGrade = distribution[0].grade;
const meanLeft = pct((mean - firstGrade + 0.5) / distribution.length);

// Desenho no meio de cada arquivo: linhas (documento) ou grade (planilha)
const FILE_GLYPH: Record<(typeof exports)[number], "lines" | "grid"> = {
  PDF: "lines",
  XLSX: "grid",
  DOCX: "lines",
};

// Relatórios: painel do relatório do evento (média por critério,
// distribuição, premiação e nota média) e os arquivos de exportação
const ReportsScene = () => (
  <div className={styles.scene}>
    <IllustrationBackdrop />

    <span className={styles.heading}>
      Relatório <span className={styles.headingEvent}>· {event}</span>
    </span>

    <FloatingCard className={`${styles.panel} ${styles.criteria}`} order={0}>
      <span className={styles.panelTitle}>Média por critério</span>
      <div className={styles.criteriaList}>
        {criteria.map((criterion) => (
          <div key={criterion.name} className={styles.criterion}>
            <span className={styles.criterionName}>{criterion.name}</span>
            <span className={styles.bar}>
              <span className={`${styles.barFill} ${styles[criterion.tone]}`} style={{ width: pct(criterion.fill) }} />
            </span>
            <span className={styles.criterionValue}>{criterion.value}</span>
          </div>
        ))}
      </div>
    </FloatingCard>

    <FloatingCard className={`${styles.panel} ${styles.distribution}`} order={1}>
      <span className={styles.panelTitle}>Distribuição das notas</span>
      <div className={styles.chart}>
        <span className={styles.meanMarker} style={{ left: meanLeft }}>
          <span className={styles.meanLabel}>média {meanLabel}</span>
        </span>
        {distribution.map((bar) => (
          <span key={bar.grade} className={styles.column}>
            <span
              className={`${styles.histBar} ${styles[bar.tone]}`}
              style={{ "--h": bar.height } as CSSProperties}
            />
          </span>
        ))}
      </div>
      <div className={styles.axis}>
        {distribution.map((bar) => (
          <span key={bar.grade}>{bar.grade}</span>
        ))}
      </div>
    </FloatingCard>

    <FloatingCard className={`${styles.panel} ${styles.awards}`} order={2}>
      <span className={styles.panelTitle}>Premiação</span>
      <ul className={styles.awardList}>
        {awards.map((award) => {
          const Icon = AWARD_ICON[award.icon];
          return (
            <li key={award.name} className={styles.award}>
              <span className={styles.awardIcon}>
                <Icon />
              </span>
              <span className={styles.awardText}>
                <span className={styles.awardName}>{award.name}</span>
                <span className={styles.awardProject}>{award.project}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </FloatingCard>

    <FloatingCard className={`${styles.panel} ${styles.average}`} order={3}>
      <span className={styles.panelTitle}>Nota média do evento</span>
      <div className={styles.averageRow}>
        <span className={styles.averageValue}>{meanLabel}</span>
        <span className={styles.delta}>
          <i className={styles.deltaArrow} />
          <span className={styles.deltaValue}>{delta}</span> vs. edição anterior
        </span>
      </div>
    </FloatingCard>

    <FloatingCard className={`${styles.panel} ${styles.export}`} order={4}>
      <span className={styles.panelTitle}>Exportar</span>
    </FloatingCard>

    {exports.map((format, index) => (
      <FloatingCard
        key={format}
        className={`${styles.file} ${styles[`file${format}`]}`}
        rotate={-8}
        order={5 + index}
      >
        <span className={styles.fileLabel}>{format}</span>
        <span className={`${styles.glyph} ${styles[FILE_GLYPH[format]]}`}>
          {FILE_GLYPH[format] === "grid" ? Array.from({ length: 9 }, (_, i) => <i key={i} />) : <><i /><i /><i /></>}
        </span>
      </FloatingCard>
    ))}
  </div>
);

export default ReportsScene;
