import React, { useState } from "react";
import clsx from "clsx";
import { LuArrowRight } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import images from "@/shared/utils/ui/images/images";
import styles from "./FallbackEventCard.module.scss";
import type { FallbackEventCardProps } from "./types";

const AVATAR_FALLBACK_URL = images.main_images.illustration.public_event_item_draft_card_illustration;

/** Card da coluna lateral. O ativo mostra a ação; os vizinhos só se deixam selecionar. */
const FallbackEventCard: React.FC<FallbackEventCardProps> = ({ item, isActive, onSelect }) => {
  const { icon: BadgeIcon } = item.badge;
  // Imagem do evento quebrada cai na ilustração; guardar a URL que falhou reseta sozinho se a imagem mudar.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const avatarSrc = item.imageUrl && item.imageUrl !== failedSrc ? item.imageUrl : null;

  return (
    <article
      className={clsx(styles.card, isActive ? styles.active : styles.idle)}
      onClick={onSelect}
    >
      <div className={clsx(styles.avatarWrap, !avatarSrc && styles.avatarFallback)}>
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt=""
            className={styles.avatarImage}
            loading="lazy"
            decoding="async"
            onError={() => setFailedSrc(avatarSrc)}
          />
        ) : (
          <img
            src={AVATAR_FALLBACK_URL}
            alt=""
            aria-hidden="true"
            className={styles.avatarIllustration}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        )}
      </div>

      <div className={styles.body}>
        <span className={clsx(styles.badge, styles[`tone-${item.badge.tone}`])}>
          <BadgeIcon aria-hidden="true" />
          {item.badge.label}
        </span>
        <h4 className={styles.title} title={item.title}>
          {item.title}
        </h4>
        <p className={styles.meta}>{item.meta}</p>

        {isActive && (
          <ButtonLink
            to={item.to}
            scheme="primary"
            size="sm"
            radius="rounded"
            rightIcon={LuArrowRight}
            className={styles.action}
          >
            {item.actionLabel}
          </ButtonLink>
        )}
      </div>
    </article>
  );
};

export default FallbackEventCard;
