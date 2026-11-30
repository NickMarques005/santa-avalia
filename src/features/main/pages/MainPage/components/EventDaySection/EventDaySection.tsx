import { useRef } from "react";
import { useInView } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import styles from "./EventDaySection.module.scss";
import { EventDayCardItem, EventDaySectionProps } from "./types";
import { EVENT_DAY_CARDS, EVENT_DAY_LEFT_CARDS, EVENT_DAY_RIGHT_CARDS } from "./constants/eventDayCards";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import SectionTitle from "../SectionTitle";
import { useReveal } from "../../hooks/useReveal";
import IllustrationEventsContainer from "./components/IllustrationEventsContainer";
import EventDayCard from "./EventDayCard";

const renderCards = (cards: EventDayCardItem[]) =>
  cards.map((card) => <EventDayCard key={card.id} card={card} />);

// Faixa em loop: a lista vai duas vezes e a trilha anda 50%, então a volta fecha sem emenda
// A cópia é só visual (aria-hidden); hover e foco na faixa pausam
const renderMarquee = (cards: EventDayCardItem[], className: string, label: string) => (
  <div className={`${styles.marquee} ${className}`} role="region" aria-label={label} tabIndex={0}>
    <div className={styles.track}>
      <ul className={styles.list} role="list">
        {renderCards(cards)}
      </ul>
      <ul className={`${styles.list} ${styles.copy}`} aria-hidden>
        {renderCards(cards)}
      </ul>
    </div>
  </div>
);

// Desktop: ilustração no centro com uma coluna de cards de cada lado (esquerda desce, direita sobe)
// Mobile: ilustração no topo e uma faixa horizontal por cima do pé dela
const EventDaySection = ({ id }: EventDaySectionProps) => {
  const { isMobileOrTablet } = useResponsive();
  const reveal = useReveal();
  const stageRef = useRef<HTMLDivElement>(null);
  // As faixas começam pausadas e só andam com a seção na tela
  const isRunning = useInView(stageRef, { amount: 0.15 });

  const header = (
    <div className={styles.header}>
      <SectionTitle id="event-day-title" lead="Feito para" highlight="o dia do evento." align="center" reveal="curtain" />
      <p className={styles.subtitle}>Acompanhe, aprove e ajuste na hora, do celular ou do computador.</p>
      <ButtonLink
        to={CompleteDocumentationPaths.EVENTS_LIVE}
        variant="outline"
        scheme="white"
        rightIcon={LuArrowRight}
        className={styles.docLink}
      >
        Ver como funciona o evento ao vivo
      </ButtonLink>
    </div>
  );

  const illustration = (
    <div className={styles.illustration}>
      <IllustrationEventsContainer />
    </div>
  );

  return (
    <section {...reveal} id={id} className={styles.section} aria-labelledby="event-day-title">
      {isMobileOrTablet ? (
        <div ref={stageRef} className={`${styles.mobile} ${isRunning ? styles.running : ""}`}>
          {header}
          {illustration}
          {renderMarquee(EVENT_DAY_CARDS, styles.row, "Funcionalidades do dia do evento")}
        </div>
      ) : (
        <div ref={stageRef} className={`${styles.stage} ${isRunning ? styles.running : ""}`}>
          {renderMarquee(EVENT_DAY_LEFT_CARDS, `${styles.column} ${styles.columnLeft}`, "Funcionalidades, parte 1")}

          <div className={styles.center}>
            {header}
            {illustration}
          </div>

          {renderMarquee(EVENT_DAY_RIGHT_CARDS, `${styles.column} ${styles.columnRight}`, "Funcionalidades, parte 2")}
        </div>
      )}
    </section>
  );
};

export default EventDaySection;
