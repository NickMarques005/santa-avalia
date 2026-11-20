import React from "react";
import ProjectPodium, { type ProjectPodiumItem } from "@/shared/components/display/ranking/ProjectPodium";
import ProjectCoverAvatar from "@/shared/components/display/ranking/ProjectCoverAvatar";
import images from "@/shared/utils/ui/images/images";
import { formatResultGrade, projectDisplayName } from "@/features/presentations/helpers/presentationResults";
import styles from "./ResultPodiumSlot.module.scss";

interface ResultPodiumSlotProps {
  podium: ProjectPodiumItem[];
  /** Projetos com nota (no ranking) e sem nota. */
  gradedCount: number;
  ungradedCount: number;
  isPartial: boolean;
}

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

// Lado do pódio no card "Resultado". O formato segue quantos projetos têm nota:
//  - nenhum: pódio todo vago (cinza) + o motivo;
//  - um só: cartão de destaque do projeto (um pódio com 2 degraus vazios ficaria mais vazio que cheio);
//  - dois ou mais: o pódio, com o degrau sem dono vago e a legenda dizendo por quê.
const ResultPodiumSlot: React.FC<ResultPodiumSlotProps> = ({ podium, gradedCount, ungradedCount, isPartial }) => {
  const outside = ungradedCount > 0 ? ` ${plural(ungradedCount, "projeto ficou", "projetos ficaram")} fora do ranking.` : "";

  if (podium.length === 0) {
    return (
      <figure className={styles.slot}>
        <ProjectPodium items={[]} />
        <figcaption className={styles.caption}>
          <strong>Sem pódio</strong>
          {isPartial
            ? "O pódio aparece quando chegar a primeira avaliação com nota."
            : "Nenhuma avaliação teve nota (só coleta de respostas), então não há classificação."}
        </figcaption>
      </figure>
    );
  }

  if (podium.length === 1) {
    const [winner] = podium;
    const name = projectDisplayName({ name: winner.projectName });
    return (
      <figure className={styles.slot}>
        <div className={styles.winner}>
          <img
            className={styles.winnerMedal}
            src={images.event_images.illustrations.event_medal_gold_illustration}
            alt=""
            aria-hidden="true"
            decoding="async"
          />
          <ProjectCoverAvatar image={winner.projectImage} className={styles.winnerAvatar} />
          <span className={styles.winnerName} title={name}>
            {name}
          </span>
          <span className={styles.winnerScore}>{formatResultGrade(winner.score)}</span>
          <span className={styles.winnerTag}>1º lugar</span>
        </div>
        <figcaption className={styles.caption}>
          {isPartial ? "Até agora, único projeto com nota." : "Único projeto com nota."}
          {outside}
        </figcaption>
      </figure>
    );
  }

  const missingPlaces = gradedCount < 3;
  return (
    <figure className={styles.slot}>
      <ProjectPodium items={podium} />
      {missingPlaces && (
        <figcaption className={styles.caption}>
          {isPartial ? "Até agora, só " : "Só "}
          {plural(gradedCount, "projeto tem", "projetos têm")} nota.{outside}
        </figcaption>
      )}
    </figure>
  );
};

export default ResultPodiumSlot;
