import React from "react";
import clsx from "clsx";
import { LuSparkles, LuX } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import LottieAnimation from "@/shared/components/media/lottie/LottieAnimation";
import useLottieAnimationData from "@/shared/hooks/media/useLottieAnimationData";
import { LazyLottieAnimations } from "@/shared/utils/ui/animations/lottieAnimationRegistry";
import styles from "./ResultsPublishedPopup.module.scss";

const trophy = LazyLottieAnimations.resultsPublished;

interface ResultsPublishedPopupProps {
  isOpen: boolean;
  eventName: string;
  projectCount?: number | null;
  evaluationCount?: number | null;
  evaluatorCount?: number | null;
  onDismiss: () => void;
  onViewResults: () => void;
}

// Sem ilustração: a peça central é o troféu animado em anéis + os números do evento.
const ResultsPublishedPopup: React.FC<ResultsPublishedPopupProps> = ({
  isOpen,
  eventName,
  projectCount,
  evaluationCount,
  evaluatorCount,
  onDismiss,
  onViewResults,
}) => {
  const trophyData = useLottieAnimationData(trophy);

  const stats = [
    { value: projectCount, label: projectCount === 1 ? "Projeto" : "Projetos" },
    { value: evaluationCount, label: evaluationCount === 1 ? "Avaliação" : "Avaliações" },
    { value: evaluatorCount, label: evaluatorCount === 1 ? "Avaliador" : "Avaliadores" },
  ].filter((stat) => typeof stat.value === "number" && stat.value > 0);

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onDismiss}
      size="xs"
      hasOverlay
      overlayDismissible={false}
      contentClassName={styles.panel}
    >
      <IconToggleButton
        icon={LuX}
        iconSize={18}
        ariaLabel="Fechar aviso"
        onClick={onDismiss}
        variant="ghost"
        scheme="neutral"
        size="sm"
        radius="circle"
        className={styles.closeButton}
      />

      <div className={styles.hero} aria-hidden="true">
        <span className={styles.ringOuter} />
        <span className={styles.ringInner} />
        <span className={styles.trophy}>
          {trophyData && (
            <LottieAnimation
              animationData={trophyData}
              width={trophy.defaultWidth}
              height={trophy.defaultHeight}
              loop={trophy.loop}
            />
          )}
        </span>
        <LuSparkles size={18} className={clsx(styles.sparkle, styles.sparkleLeft)} />
        <LuSparkles size={14} className={clsx(styles.sparkle, styles.sparkleRight)} />
      </div>

      <div className={styles.body}>
        <span className={styles.eyebrow}>Resultados publicados</span>
        <h2 className={styles.title}>{eventName}</h2>
        <p className={styles.message}>
          O ranking final e as notas de cada projeto já estão disponíveis. Confira como cada trabalho se saiu.
        </p>
      </div>

      {stats.length > 0 && (
        <dl className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt className={styles.statLabel}>{stat.label}</dt>
              <dd className={styles.statValue}>{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className={styles.actions}>
        <Button scheme="action" radius="pill" width="100%" onClick={onViewResults}>
          Ver resultados
        </Button>
        <Button variant="ghost" scheme="neutral" radius="pill" width="100%" onClick={onDismiss}>
          Agora não
        </Button>
      </div>
    </BaseFloatingPanel>
  );
};

export default ResultsPublishedPopup;
