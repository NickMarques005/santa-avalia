import { CSSProperties } from "react";
import {
  LuArrowUp,
  LuCircleCheck,
  LuClock,
  LuEllipsisVertical,
  LuFlaskConical,
  LuLightbulb,
  LuPresentation,
  LuStar,
} from "react-icons/lu";
import { resourceStatusToneColors } from "@/shared/constants/component/resource-status-tone.config";
import styles from "./EvaluationsScene.module.scss";
import IllustrationBackdrop from "../../components/IllustrationBackdrop";
import BrowserWindow from "../../components/BrowserWindow";
import FloatingCard from "../../components/FloatingCard";
import InitialsAvatar from "../../../../../InitialsAvatar";
import {
  CriterionMock,
  EVALUATIONS_MOCK,
  EvaluationCardMock,
  KpiMock,
} from "../../../../constants/showcaseIllustrationMocks";

const { url, form, kpis, cards, consolidation } = EVALUATIONS_MOCK;

const CRITERION_ICONS = [LuFlaskConical, LuLightbulb, LuPresentation];
const KPI_ICONS = [LuCircleCheck, LuStar];

// Mesmo verde do "concluído" dos badges de status do app
const SUCCESS = resourceStatusToneColors.success;
const successVars = { "--success-text": SUCCESS.text, "--success-bg": SUCCESS.bg } as CSSProperties;

// Estrelas decorativas em arco ao lado do anel (tamanho e altura de cada uma)
const STARS = [
  { size: 22, lift: -2 },
  { size: 24, lift: 8 },
  { size: 32, lift: 16 },
  { size: 24, lift: 6 },
];

const RING_RADIUS = 20;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

const fill = (value: number) => ({ "--fill": `${value * 100}%` }) as CSSProperties;

const Slider = ({ value }: { value: number }) => (
  <span className={styles.track} style={fill(value)}>
    <span className={styles.trackFill} />
    <span className={styles.knob} />
  </span>
);

const CriterionRow = ({ criterion, index }: { criterion: CriterionMock; index: number }) => {
  const Icon = CRITERION_ICONS[index];

  return (
    <div className={styles.criterion}>
      <span className={styles.criterionIcon}>
        <Icon />
      </span>
      <div className={styles.criterionBody}>
        <span className={styles.criterionName}>
          {criterion.name} <span className={styles.weight}>· peso {criterion.weight}</span>
        </span>
        {criterion.kind === "slider" ? (
          <span className={styles.sliderRow}>
            <Slider value={criterion.fill ?? 0} />
            <span className={styles.valueChip}>{criterion.value}</span>
          </span>
        ) : (
          <span className={styles.options}>
            {criterion.options?.map((option) => (
              <span
                key={option}
                className={`${styles.option} ${option === criterion.selected ? styles.optionSelected : ""}`}
              >
                {option}
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
};

const KpiCard = ({ kpi, index }: { kpi: KpiMock; index: number }) => {
  const Icon = KPI_ICONS[index];

  return (
    <div className={styles.kpi}>
      <span className={styles.kpiIcon}>
        <Icon />
      </span>
      <div className={styles.kpiText}>
        <span className={styles.kpiLabel}>{kpi.label}</span>
        <span className={styles.kpiValue}>{kpi.value}</span>
        <span className={styles.kpiDelta}>
          <LuArrowUp className={styles.kpiDeltaIcon} />
          <span className={styles.kpiDeltaValue}>{kpi.delta}</span> · período anterior
        </span>
      </div>
      <svg className={`${styles.sparkline} ${styles[kpi.tone]}`} viewBox="0 0 100 50" preserveAspectRatio="none">
        {kpi.tone === "teal" && <path className={styles.sparkArea} d={`${kpi.sparkline} V50 H0 Z`} />}
        <path className={styles.sparkLine} d={kpi.sparkline} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
};

const EvaluationCard = ({ card }: { card: EvaluationCardMock }) => (
  <div className={styles.evalCard}>
    <div className={styles.evalHeader}>
      <span className={styles.badge}>
        <LuCircleCheck />
        Concluída
      </span>
      <LuEllipsisVertical className={styles.menu} />
    </div>

    <div className={styles.evalVisual}>
      <span className={styles.stars}>
        {STARS.map((star, index) => (
          <LuStar
            key={index}
            className={styles.star}
            style={{ width: star.size, height: star.size, translate: `0 ${-star.lift}px` }}
          />
        ))}
      </span>
      <span className={styles.ring}>
        <svg viewBox="0 0 48 48">
          <circle className={styles.ringTrack} cx="24" cy="24" r={RING_RADIUS} />
          <circle
            className={styles.ringValue}
            cx="24"
            cy="24"
            r={RING_RADIUS}
            strokeDasharray={`${RING_LENGTH * card.progress} ${RING_LENGTH}`}
          />
        </svg>
        <span className={styles.ringLabel}>{card.score}</span>
      </span>
    </div>

    <div className={styles.evalMeta}>
      <span className={styles.evalEvent}>{card.event}</span>
      <span className={styles.evalTitle}>{card.title}</span>
      <span className={styles.evalDate}>
        <LuClock />
        Finalizada em {card.date}
      </span>
    </div>
  </div>
);

// Avaliações: visão geral na janela, formulário sendo preenchido à esquerda e
// a consolidação dos avaliadores à direita
const EvaluationsScene = () => (
  <div className={styles.scene} style={successVars}>
    <IllustrationBackdrop />

    <BrowserWindow url={url} className={styles.window}>
      <div className={styles.overview}>
        <span className={styles.overviewTitle}>Visão geral</span>
        <div className={styles.kpis}>
          {kpis.map((kpi, index) => (
            <KpiCard key={kpi.label} kpi={kpi} index={index} />
          ))}
        </div>
        <div className={styles.evalCards}>
          {cards.map((card) => (
            <EvaluationCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </BrowserWindow>

    <FloatingCard className={styles.formCard} rotate={-3} order={0}>
      <span className={styles.cardTitle}>Avaliando: {form.project}</span>
      <div className={styles.criteria}>
        {form.criteria.map((criterion, index) => (
          <CriterionRow key={criterion.name} criterion={criterion} index={index} />
        ))}
      </div>
      <div className={styles.partial}>
        <span className={styles.partialLabel}>Nota parcial</span>
        <span className={styles.partialValue}>{form.partial}</span>
        <span className={styles.partialBar} style={fill(form.partialFill)}>
          <span className={styles.trackFill} />
        </span>
      </div>
    </FloatingCard>

    <FloatingCard className={styles.consolidationCard} rotate={4} order={1}>
      <span className={styles.cardTitle}>Consolidação</span>
      <div className={styles.evaluators}>
        {consolidation.evaluators.map((evaluator) => (
          <div key={evaluator.name} className={styles.evaluator}>
            <InitialsAvatar name={evaluator.name} color={evaluator.color} size={48} />
            <span className={styles.evaluatorScore}>{evaluator.score}</span>
          </div>
        ))}
      </div>
      <div className={styles.final}>
        <span className={styles.finalLabel}>Nota final</span>
        <span className={styles.finalValue}>{consolidation.final}</span>
      </div>
    </FloatingCard>
  </div>
);

export default EvaluationsScene;
