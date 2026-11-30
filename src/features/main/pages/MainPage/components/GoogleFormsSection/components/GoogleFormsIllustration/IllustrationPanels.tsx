import { CSSProperties, ReactNode, RefObject } from "react";
import { LuCalculator } from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";
import styles from "./GoogleFormsIllustration.module.scss";
import LandingMascot from "../../../LandingMascot";

const CHOICES = ["Excelente", "Bom", "Regular"];
const SCALE = [1, 2, 3, 4, 5];

const GOOGLE_FORMS_LOGO = images.form_images.illustrations.google_forms_logo_icon;
const SANTA_AVALIA_LOGO = images.generic_images.logo.santaavalia_icon_default;

type DivRef = RefObject<HTMLDivElement | null>;
type SpanRef = RefObject<HTMLSpanElement | null>;

// Questões que esvaziam e se preenchem ao longo do loop
export interface QuestionRefs {
  questions: DivRef[];
  // Espaço vazio da questão (contorno tracejado + linhas-esqueleto)
  slots: SpanRef[];
  // Conteúdo da questão
  contents: DivRef[];
  // Contorno que acende quando um card encaixa (só no Santa Avalia)
  landings?: SpanRef[];
}

interface PanelProps extends QuestionRefs {
  // Posição do grupo (card + badge) na cena
  groupStyle: CSSProperties;
  // Inclinação em perspectiva do card
  panelStyle: CSSProperties;
  // Face do badge circular (o GSAP anima esta, não o encaixe)
  badge: DivRef;
}

interface GooglePanelProps extends PanelProps {
  // Card do Google Forms, que pulsa em vermelho quando o export chega
  panel: DivRef;
}

interface SantaPanelProps extends PanelProps {
  // Valor da nota final, que aparece junto com o selo de pesos
  grade: RefObject<HTMLElement | null>;
}

const Radio = () => <span className={styles.radio} />;

// Badge circular centralizado acima do card, sem a inclinação dele
const Badge = ({ face, src, tone }: { face: DivRef; src: string; tone: string }) => (
  <div className={styles.badge}>
    <div ref={face} className={`${styles.badgeFace} ${tone}`}>
      <img src={src} alt="" loading="lazy" decoding="async" draggable={false} />
    </div>
  </div>
);

const ChoiceOptions = () =>
  CHOICES.map((choice) => (
    <span key={choice} className={styles.choice}>
      <Radio />
      {choice}
    </span>
  ));

const ScaleOptions = () => (
  <span className={styles.scale}>
    {SCALE.map((n) => (
      <span key={n} className={styles.scaleItem}>
        {n}
        <Radio />
      </span>
    ))}
  </span>
);

// As 3 questões, iguais nos dois cards; muda só o acabamento de cada caixa
const Questions = ({ refs, boxes }: { refs: QuestionRefs; boxes: [string, string, string] }) => {
  const items: ReactNode[] = [
    <>
      <span className={styles.questionLabel}>1. Qualidade do projeto</span>
      <ChoiceOptions />
    </>,
    <>
      <span className={styles.questionLabel}>2. Nota geral (1 a 5)</span>
      <ScaleOptions />
    </>,
    <>
      <span className={styles.questionLabel}>3. Comentários adicionais</span>
      <span className={styles.input}>Digite aqui...</span>
    </>,
  ];

  return items.map((item, index) => (
    <div key={index} ref={refs.questions[index]} className={`${styles.question} ${boxes[index]}`}>
      {refs.landings && <span ref={refs.landings[index]} className={styles.landing} />}
      <span ref={refs.slots[index]} className={styles.slot}>
        <span />
        <span />
      </span>
      <div ref={refs.contents[index]} className={styles.questionContent}>
        {item}
      </div>
    </div>
  ));
};

// Painel claro do Google Forms: começa preenchido, esvazia quando os cards saem
export const GooglePanel = ({ groupStyle, panelStyle, badge, panel, ...refs }: GooglePanelProps) => (
  <div className={styles.cardGroup} style={groupStyle}>
    <Badge face={badge} src={GOOGLE_FORMS_LOGO} tone={styles.badgeGoogle} />
    <div ref={panel} className={`${styles.panel} ${styles.googlePanel}`} style={panelStyle}>
      <div className={styles.googleHeader}>Google Forms</div>
      <div className={styles.googleTitle}>Avaliação de projetos</div>
      <Questions refs={refs} boxes={["", styles.googleBox, styles.googleBox]} />
    </div>
  </div>
);

// Painel vinho do Santa Avalia, com selos e nota final: começa vazio
export const SantaPanel = ({ groupStyle, panelStyle, badge, grade, ...refs }: SantaPanelProps) => (
  <div className={styles.cardGroup} style={groupStyle}>
    <Badge face={badge} src={SANTA_AVALIA_LOGO} tone={styles.badgeSanta} />
    <div className={`${styles.panel} ${styles.santaPanel}`} style={panelStyle}>
      <div className={styles.santaHeader}>
        <LandingMascot className={styles.santaHeaderMascot} />
        Santa Avalia
      </div>

      {/* Pesos são percentuais e a nota sai deles (pontuação calculada) */}
      <div className={styles.santaTags}>
        <span className={styles.weightPill}>Peso 40%</span>
        <span className={styles.scoringPill}>
          <LuCalculator />
          Pontuação calculada
        </span>
      </div>

      <Questions refs={refs} boxes={[styles.santaBox, "", ""]} />

      <div className={styles.finalGrade}>
        Nota final
        <strong ref={grade} className={styles.finalGradeValue}>
          8,6
        </strong>
      </div>
    </div>
  </div>
);
