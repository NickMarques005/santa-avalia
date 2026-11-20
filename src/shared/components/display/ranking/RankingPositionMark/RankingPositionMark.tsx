import React from "react";
import images from "@/shared/utils/ui/images/images";
import styles from "./RankingPositionMark.module.scss";

const MEDALS: Record<number, string> = {
  1: images.main_images.illustration.project_gold_medal_illustration,
  2: images.main_images.illustration.project_silver_medal_illustration,
  3: images.main_images.illustration.project_copper_medal_illustration,
};

interface RankingPositionMarkProps {
  /** Sem posição (projeto fora do ranking): círculo neutro com "—", nunca medalha. */
  position: number | null;
}

/**
 * Posição no ranking: medalha (ouro/prata/bronze, já com o número) no pódio; círculo com o número no resto.
 * Tamanho pela variável `--rank-mark-size` do pai (padrão 52px).
 */
const RankingPositionMark: React.FC<RankingPositionMarkProps> = ({ position }) => {
  const medal = position != null ? MEDALS[position] : undefined;
  if (medal) {
    return (
      <span className={styles.medal} data-position={position}>
        <img src={medal} alt={`${position}º lugar`} loading="lazy" decoding="async" draggable={false} />
      </span>
    );
  }
  return (
    <span className={styles.positionCircle} aria-label={position != null ? `${position}º lugar` : "Sem posição no ranking"}>
      {position ?? "—"}
    </span>
  );
};

export default RankingPositionMark;
