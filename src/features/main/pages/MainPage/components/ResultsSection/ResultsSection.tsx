import { CSSProperties, FocusEvent, MouseEvent, PointerEvent, useEffect, useRef, useState } from "react";
import { IconType } from "react-icons";
import { LuFileText, LuGlobe, LuTrendingUp } from "react-icons/lu";
import styles from "./ResultsSection.module.scss";
import { ArtifactId, ResultsSectionProps } from "./types";
import { STAGE_CONFIG } from "./constants/stageConfig";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import TrailLink from "@/shared/components/controls/toggle/link/TrailLink/TrailLink";
import SectionTitle from "../SectionTitle";
import WavyLines from "../WavyLines";
import ResultsStage from "./components/ResultsStage";
import { useReveal } from "../../hooks/useReveal";

interface ResultsItem {
  id: ArtifactId;
  title: string;
  description: string;
  icon: IconType;
}

const ITEMS: ResultsItem[] = [
  {
    id: "result",
    title: "Resultado na hora",
    description: "Notas consolidadas assim que o último avaliador envia, e a premiação que você define.",
    icon: LuTrendingUp,
  },
  {
    id: "public",
    title: "Página pública",
    description: "Projetos premiados e avaliações por projeto, com visibilidade controlada.",
    icon: LuGlobe,
  },
  {
    id: "reports",
    title: "Relatórios com a sua marca",
    description: "PDF, Excel e Word, com templates e a logo da instituição.",
    icon: LuFileText,
  },
];

const REST: ArtifactId = "result";
const RETURN_DELAY = 250;

const ResultsSection = ({ id, stageConfig = STAGE_CONFIG, forcedActive }: ResultsSectionProps) => {
  const reveal = useReveal();
  const [active, setActive] = useState<ArtifactId>(REST);
  // Toque e teclado fixam a escolha (não há hover para segurar)
  const [pinned, setPinned] = useState<ArtifactId | null>(null);
  const returnTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(returnTimer.current), []);

  const show = (target: ArtifactId) => {
    window.clearTimeout(returnTimer.current);
    setActive(target);
  };

  const scheduleReturn = () => {
    window.clearTimeout(returnTimer.current);
    returnTimer.current = window.setTimeout(() => setActive(pinned ?? REST), RETURN_DELAY);
  };

  const handlePointerEnter = (target: ArtifactId) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") show(target);
  };

  const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType === "mouse") scheduleReturn();
  };

  const handleFocus = (target: ArtifactId) => (event: FocusEvent<HTMLButtonElement>) => {
    if (event.currentTarget.matches(":focus-visible")) show(target);
  };

  // Clique de mouse não fixa (o hover já mostra); toque, Enter e Espaço fixam,
  // e repetir no item fixado solta
  const handleClick = (target: ArtifactId) => (event: MouseEvent) => {
    if ((event.nativeEvent as globalThis.PointerEvent).pointerType === "mouse") return;
    const next = pinned === target ? null : target;
    setPinned(next);
    show(next ?? REST);
  };

  // Peça tocada no palco: fixa direto (não solta ao repetir, para não piscar)
  const handleStageSelect = (target: ArtifactId) => {
    setPinned(target);
    show(target);
  };

  const current = forcedActive ?? active;

  return (
    <section {...reveal} id={id} className={styles.section} aria-labelledby="results-title">
      <span className={styles.backdrop} aria-hidden>
        <WavyLines className={styles.lines} opacity={0.34} />
      </span>

      <div className={styles.textCol}>
        <SectionTitle id="results-title" lead="Do último voto" highlight="ao relatório." reveal="flip" />
        <p className={styles.subtitle}>Resultado na hora, premiação na página pública do evento e relatórios com a sua marca.</p>

        <div className={styles.list}>
          {ITEMS.map(({ id: itemId, title, description, icon: Icon }, index) => (
            <button
              key={itemId}
              type="button"
              className={styles.item}
              style={{ "--i": index } as CSSProperties}
              data-pinned={pinned === itemId || undefined}
              aria-pressed={current === itemId}
              onPointerEnter={handlePointerEnter(itemId)}
              onPointerLeave={handlePointerLeave}
              onFocus={handleFocus(itemId)}
              onBlur={scheduleReturn}
              onClick={handleClick(itemId)}
            >
              <span className={styles.itemIcon} aria-hidden>
                <Icon />
              </span>
              <span className={styles.itemText}>
                <span className={styles.itemTitle}>{title}</span>
                <span className={styles.itemDescription}>{description}</span>
              </span>
            </button>
          ))}
        </div>

        <TrailLink href={CompleteDocumentationPaths.REPORTS} fontSize="1rem">
          Saiba mais sobre relatórios
        </TrailLink>
      </div>

      <div className={styles.stageCol}>
        <ResultsStage active={current} config={stageConfig} onSelect={handleStageSelect} />
      </div>
    </section>
  );
};

export default ResultsSection;
