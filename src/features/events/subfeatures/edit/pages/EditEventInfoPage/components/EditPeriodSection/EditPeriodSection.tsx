import React, { useState } from "react";
import styles from "./EditPeriodSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import EventPeriodSlotCard from "@/features/events/subfeatures/edit/pages/EditEventInfoPage/components/EventPeriodSlotCard";
import { EventPeriod } from "@/shared/types/common/period/period.types";
import { RiCalendarEventFill } from "react-icons/ri";
import { MdAccessTime } from "react-icons/md";
import { TbCalendarOff, TbClock, TbHourglass } from "react-icons/tb";
import {
  formatMinutesLabel,
  getPeriodSlotDates,
  getPeriodWorkloadMinutes,
} from "@/features/events/helpers/periodSlotDisplay";
import { LuCalendarCheck, LuCalendarFold } from "react-icons/lu";
import EventPeriodCalendar from "@/features/events/subfeatures/edit/pages/EditEventInfoPage/components/EventPeriodCalendar";
import { getEventTimezoneLabel } from "@/features/events/helpers/formatEventSchedule.helper";
import {
  formatDateCompactLabel,
  calcPeriodDuration,
} from "@/shared/utils/date/formatDate";

interface EditPeriodSectionProps {
  period?: EventPeriod;
}

const EditPeriodSection: React.FC<EditPeriodSectionProps> = ({ period }) => {
  // Hover num card destaca as ocorrências daquele horário no calendário
  const [hoveredSlotIdx, setHoveredSlotIdx] = useState<number | null>(null);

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
  const workloadMinutes = getPeriodWorkloadMinutes(period);
  const excludedDates = [...(period.excludedDates ?? [])].sort();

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

          {workloadMinutes > 0 && (
            <div className={styles.dateCard}>
              <div className={styles.dateIconBox}>
                <TbHourglass size={20} color="currentColor" />
              </div>
              <div className={styles.dateInfo}>
                <span className={styles.dateLabel}>Carga horária</span>
                <span className={styles.dateValue}>
                  {formatMinutesLabel(workloadMinutes)}
                </span>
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
            <div className={styles.slotsGrid}>
              {period.slots!.map((slot, idx) => (
                <EventPeriodSlotCard
                  key={slot.id}
                  slot={slot}
                  colorIndex={idx}
                  occurrences={getPeriodSlotDates(slot, period).length}
                  onMouseEnter={() => setHoveredSlotIdx(idx)}
                  onMouseLeave={() => setHoveredSlotIdx(null)}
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

          {excludedDates.length > 0 && (
            <div className={styles.excludedBlock}>
              <span className={styles.excludedTitle}>
                <TbCalendarOff size={15} aria-hidden="true" />
                Dias sem programação
              </span>
              <ul className={styles.excludedList}>
                {excludedDates.map((date) => (
                  <li key={date} className={styles.excludedChip}>
                    {formatDateCompactLabel(date)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Calendário */}
        <div className={styles.calendarBlock}>
          <EventPeriodCalendar
            period={period}
            highlightSlotIdx={hoveredSlotIdx}
          />
        </div>
      </ContentSection>
    </div>
  );
};

export default EditPeriodSection;
