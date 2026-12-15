import { CSSProperties } from "react";
import { LuCalendarMinus2, LuLayers, LuMapPin } from "react-icons/lu";
import { EVENT_STATUS_CONFIG } from "@/shared/constants/component/event-status.map.labels";
import styles from "./EventsScene.module.scss";
import IllustrationBackdrop from "../../components/IllustrationBackdrop";
import BrowserWindow from "../../components/BrowserWindow";
import FloatingCard from "../../components/FloatingCard";
import InitialsAvatar from "../../../../../InitialsAvatar";
import {
  CalendarEventMock,
  EVENTS_MOCK,
  EventCardMock,
} from "../../../../constants/showcaseIllustrationMocks";

const { url, title, inProgress, month, weekDays, daysInMonth, calendarEvents, cards, live } = EVENTS_MOCK;

const WEEKS = Math.ceil(daysInMonth / 7);
// O mês começa num domingo: o dia d fica na semana floor((d-1)/7), coluna (d-1)%7
const cellOf = (day: number) => ({ week: Math.floor((day - 1) / 7), col: (day - 1) % 7 });
// Linha 1 do grid é o cabeçalho dos dias da semana
const gridArea = (day: number, span = 1) => {
  const { week, col } = cellOf(day);
  return { gridRow: week + 2, gridColumn: `${col + 1} / span ${span}` };
};

const EVENT_BY_DAY = new Map(calendarEvents.map((event) => [event.day, event]));
const CELL_CLASS: Partial<Record<CalendarEventMock["kind"], string>> = {
  highlight: styles.cellHighlight,
  soft: styles.cellSoft,
};

const COMPLETED = EVENT_STATUS_CONFIG.completed;

// Pilha da direita: o primeiro do mock fica na frente; a entrada vem de trás para a frente
const STACK = [
  { className: styles.cardFront, rotate: 6 },
  { className: styles.cardMiddle, rotate: 8 },
  { className: styles.cardBack, rotate: 10 },
];

const Calendar = () => (
  <div className={styles.calendar}>
    {weekDays.map((weekDay, col) => (
      <span key={weekDay} className={styles.weekDay} style={{ gridRow: 1, gridColumn: col + 1 }}>
        {weekDay}
      </span>
    ))}

    {Array.from({ length: WEEKS * 8 }, (_, index) => {
      const week = Math.floor(index / 8);
      const col = index % 8;
      const day = week * 7 + col + 1;
      // A 8ª coluna é só a continuação da grade, que some sob os cards
      const isDay = col < 7 && day <= daysInMonth;
      const kind = isDay ? EVENT_BY_DAY.get(day)?.kind : undefined;

      return (
        <span
          key={index}
          className={`${styles.cell} ${kind ? (CELL_CLASS[kind] ?? "") : ""}`}
          style={{ gridRow: week + 2, gridColumn: col + 1 }}
        >
          {isDay && <span className={styles.dayNumber}>{day}</span>}
        </span>
      );
    })}

    {calendarEvents.map((event) => (
      <span key={event.name} className={`${styles.event} ${styles[event.kind]}`} style={gridArea(event.day, event.span)}>
        {event.name}
      </span>
    ))}
  </div>
);

const EventCard = ({ card }: { card: EventCardMock }) => (
  <>
    <div className={styles.cover}>
      {card.status === "live" && (
        <span className={styles.live}>
          <i className={styles.liveDot} />
          Ao vivo
        </span>
      )}
      {card.status === "completed" && (
        <span className={styles.status} style={{ color: COMPLETED.color, background: COMPLETED.bg }}>
          {COMPLETED.label}
        </span>
      )}
      <LuCalendarMinus2 className={styles.coverIcon} />
      <span className={styles.date}>
        <span className={styles.dateDay}>{card.day}</span>
        <span className={styles.dateMonth}>{card.month}</span>
      </span>
    </div>

    <div className={styles.cardBody}>
      <span className={styles.cardTitle}>{card.name}</span>
      <span className={styles.meta}>
        <LuMapPin />
        {card.location}
      </span>
      <span className={styles.meta}>
        <LuLayers />
        {card.projects} projetos
      </span>
      <div className={styles.evaluators}>
        <span className={styles.evaluatorsLabel}>Avaliadores</span>
        <span className={styles.avatars}>
          {card.evaluators.map((evaluator) => (
            <InitialsAvatar key={evaluator.name} name={evaluator.name} color={evaluator.color} size={36} />
          ))}
        </span>
      </div>
    </div>
  </>
);

// Eventos: calendário do mês na janela, pilha de cards dos eventos à direita
// e o progresso do evento ao vivo embaixo
const EventsScene = () => (
  <div className={styles.scene}>
    <IllustrationBackdrop />

    <BrowserWindow url={url} className={styles.window}>
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.appIcon}>
            <LuCalendarMinus2 />
          </span>
          <span className={styles.title}>{title}</span>
          <span className={styles.inProgress}>
            <i className={styles.liveDot} />
            Em andamento <span className={styles.inProgressCount}>{inProgress}</span>
          </span>
        </div>
        <span className={styles.month}>{month}</span>
        <Calendar />
      </div>
    </BrowserWindow>

    {cards
      .map((card, index) => ({ card, ...STACK[index], order: cards.length - 1 - index }))
      .reverse()
      .map(({ card, className, rotate, order }) => (
        <FloatingCard key={card.name} className={`${styles.eventCard} ${className}`} rotate={rotate} order={order}>
          <EventCard card={card} />
        </FloatingCard>
      ))}

    <FloatingCard className={styles.livePill} order={cards.length}>
      <i className={styles.liveDot} />
      <span>Ao vivo agora</span>
      <span className={styles.pillDivider} />
      <span>
        Avaliações {live.done} de {live.total}
      </span>
      <span className={styles.progress} style={{ "--fill": `${(live.done / live.total) * 100}%` } as CSSProperties}>
        <span className={styles.progressFill} />
      </span>
    </FloatingCard>
  </div>
);

export default EventsScene;
