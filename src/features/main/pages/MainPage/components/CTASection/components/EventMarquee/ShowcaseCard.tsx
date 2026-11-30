import { Link } from "react-router-dom";
import { LuArrowUpRight } from "react-icons/lu";
import styles from "./ShowcaseCard.module.scss";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import { ShowcaseCardProps } from "./types";

const CARD_WIDTH = 280;
const CARD_HEIGHT = 176;

// Card de evento: capa cobrindo tudo, scrim embaixo, nome num bloco de vidro
// e uma seta decorativa; o card inteiro é o link para a página pública
const ShowcaseCard = ({ event, tone, focusable }: ShowcaseCardProps) => {
  const content = (
    <>
      {event.imageUrl ? (
        <img
          className={styles.cover}
          src={event.imageUrl}
          width={CARD_WIDTH}
          height={CARD_HEIGHT}
          loading="lazy"
          decoding="async"
          alt=""
        />
      ) : (
        <span className={styles.cover} data-tone={tone} />
      )}
      <span className={styles.scrim} />
      <span className={styles.arrow} aria-hidden="true">
        <LuArrowUpRight />
      </span>
      <span className={styles.name}>{event.name}</span>
    </>
  );

  // Mock (sem slug) não tem página pública: card só visual
  if (!event.slug) return <div className={styles.card}>{content}</div>;

  return (
    <Link
      className={styles.card}
      to={eventViewPath(event.slug)}
      aria-label={event.name}
      tabIndex={focusable ? undefined : -1}
    >
      {content}
    </Link>
  );
};

export default ShowcaseCard;
