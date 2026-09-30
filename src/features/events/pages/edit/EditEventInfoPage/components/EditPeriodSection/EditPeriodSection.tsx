import React from "react";
import styles from "./EditPeriodSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import EventPeriodSlotCard from "@/features/events/components/EventPeriodSlotCard";
import { EventPeriod } from "@/shared/types/features/period/period.types";
import { RiCalendarEventFill } from "react-icons/ri";
import { MdAccessTime } from "react-icons/md";
import { TbClock } from "react-icons/tb";
import { LuCalendarCheck, LuCalendarFold } from "react-icons/lu";
import EventPeriodCalendar from "@/features/events/components/EventPeriodCalendar";
import { getEventTimezoneLabel } from "@/features/events/helpers/formatEventSchedule.helper";
import {
  formatDateCompactLabel,
  calcPeriodDuration,
} from "@/shared/utils/date/formatDate";

interface EditPeriodSectionProps {
  period?: EventPeriod;
}

const EditPeriodSection: React.FC<EditPeriodSectionProps> = ({ period }) => {
  if (!period) {
    return (
      <div className={styles.sectionWrapper}>
        <ContentSection
          title="Agenda do Evento"
          groupIcon={RiCalendarEventFill}
          groupIconSize={20}
          hasDivider={false}
        >
          <EmptyStateFallback
            title="Período não definido"
            description="Adicione as datas de início e término para configurar a agenda."
            icon={<RiCalendarEventFill aria-hidden="true" />}
            size="medium"
            showCircularBackground
            centered
          />
        </ContentSection>
      </div>
    );
  }

  const onlyOneDay =
    period.startDate && period.endDate && period.startDate === period.endDate;
  const duration = calcPeriodDuration(period.startDate, period.endDate);
  const hasSlots = period.slots && period.slots.length > 0;

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Agenda do Evento"
        groupIcon={RiCalendarEventFill}
        groupIconSize={20}
        hasDivider={false}
      >
        {/* Cards de datas */}
        <div className={styles.dateGrid}>
          <div className={styles.dateCard}>
            <div className={styles.dateIconBox}>
              <LuCalendarFold size={20} color="currentColor" />
            </div>
            <div className={styles.dateInfo}>
              <span className={styles.dateLabel}>Data de Início</span>
              <span className={styles.dateValue}>
                {formatDateCompactLabel(period.startDate) || "Não definida"}
              </span>
            </div>
          </div>

          {period.endDate && !onlyOneDay && (
            <div className={styles.dateCard}>
              <div className={styles.dateIconBox}>
                <LuCalendarCheck size={20} color="currentColor" />
              </div>
              <div className={styles.dateInfo}>
                <span className={styles.dateLabel}>Data de Término</span>
                <span className={styles.dateValue}>
                  {formatDateCompactLabel(period.endDate)}
                </span>
              </div>
            </div>
          )}

          {duration && (
            <div className={styles.dateCard}>
              <div className={styles.dateIconBox}>
                <MdAccessTime size={20} color="currentColor" />
              </div>
              <div className={styles.dateInfo}>
                <span className={styles.dateLabel}>Duração</span>
                <span className={styles.dateValue}>{duration}</span>
              </div>
            </div>
          )}
        </div>

        {/* Slots */}
        <div className={styles.slotsSection}>
          <div className={styles.slotsHeader}>
            <div className={styles.slotsTitle}>
              <TbClock size={17} color="#6b7280" />
              <span>Horários Programados</span>
            </div>
            {/* Início/fim automáticos do evento usam este fuso (não o do navegador). */}
            <span className={styles.slotsTimezone}>
              Fuso: {getEventTimezoneLabel(period.timezone)}
            </span>
          </div>

          {hasSlots ? (
            // Grid responsivo: min 200px por coluna
            <div className={styles.slotsGrid}>
              {period.slots!.map((slot, idx) => (
                <EventPeriodSlotCard
                  key={slot.id}
                  slot={slot}
                  colorIndex={idx}
                />
              ))}
            </div>
          ) : (
            <div className={styles.slotsEmpty}>
              <EmptyStateFallback
                title="Nenhum horário cadastrado"
                description="Adicione horários para organizar a agenda do evento."
                icon={<TbClock aria-hidden="true" />}
                size="small"
                showCircularBackground
                centered
              />
            </div>
          )}
        </div>

        {/* Calendário */}
        <div className={styles.calendarBlock}>
          <EventPeriodCalendar period={period} />
        </div>
      </ContentSection>
    </div>
  );
};

export default EditPeriodSection;
