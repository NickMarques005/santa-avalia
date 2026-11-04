import React from "react";
import clsx from "clsx";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import cardStyles from "@/features/projects/components/_cards/PublicProjectCard/PublicProjectCard.module.scss";
import styles from "./SkeletonPublicProjectCard.module.scss";
import { SkeletonPublicProjectCardProps } from "./types";

// Mesma árvore e mesmas classes do PublicProjectCard; só o conteúdo vira texto "fantasma".
// O height sai da tipografia/espaçamento reais, então acompanha o card em qualquer breakpoint.
const SkeletonPublicProjectCard: React.FC<SkeletonPublicProjectCardProps> = ({
  showEventName = true,
  className,
}) => {
  return (
    <div className={clsx(cardStyles.card, styles.card, className)} aria-hidden="true">
      <div className={clsx(cardStyles.cover, styles.pulse)} />

      <div className={cardStyles.body}>
        <div className={cardStyles.contentWrap}>
          <h3 className={clsx(cardStyles.title, styles.ghost, styles.pulse)}>
            Título do projeto de exemplo que ocupa duas linhas no card
          </h3>
          <p className={clsx(cardStyles.description, styles.ghost, styles.pulse)}>
            Descrição do projeto de exemplo que ocupa duas linhas no card para reservar o espaço
          </p>
        </div>

        {showEventName && (
          <div className={cardStyles.footerWrap}>
            <BaseDivider margin="0" />
            <div className={cardStyles.footer}>
              <span className={clsx(cardStyles.metaItem, cardStyles.eventName)}>
                <span className={clsx(cardStyles.metaText, styles.ghost, styles.pulse)}>
                  Nome do evento
                </span>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkeletonPublicProjectCard;
