import React from "react";
import { AnimatePresence } from "framer-motion";
import { MdAddCircle } from "react-icons/md";
import { LuCalendarFold } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import SortableContainer from "@/shared/components/utility/drag/SortableContainer";
import SortableItemWrapper from "@/shared/components/utility/drag/SortableItemWrapper";
import ComputeEventPeriodSummary from "@/features/events/components/ComputeEventPeriodSummary";
import SlotRow from "@/features/events/components/forms/EventPeriodFormSection/components/SlotRow/SlotRow";
import { usePeriodSlotsBehavior } from "@/features/events/components/forms/EventPeriodFormSection/hooks/usePeriodSlotsBehavior";
import { useSlotControls } from "@/features/events/components/forms/EventPeriodFormSection/hooks/useSlotControls";
import { EventPeriod, EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";
import styles from "./EventScheduleFormSection.module.scss";

const EventScheduleFormSection: React.FC = () => {
  const { periodSlotsArray, addSlot, removeSlot, updateSlot, reorderSlots, hasStart, period } =
    usePeriodSlotsBehavior();

  const { isSlotExpanded, toggleSlotExpanded, handleRemove, handleUpdate } = useSlotControls({
    removeSlot,
    updateSlot,
  });

  const sortableSlots = periodSlotsArray.fields as unknown as EventPeriodSlot[];
  const periodLabel = formatPeriodLabel(period.startDate, period.endDate);

  return (
    <div className={styles.wrapper}>
      <div className={styles.periodSummary}>
        <LuCalendarFold size={22} className={styles.periodSummaryIcon} />
        <div className={styles.periodSummaryText}>
          <span className={styles.periodSummaryLabel}>Período atual do evento</span>
          <span className={styles.periodSummaryValue}>
            {periodLabel.main}
            {periodLabel.sub && ` · ${periodLabel.sub}`}
          </span>
        </div>
      </div>

      <div className={styles.slotsHeader}>
        <div className={styles.slotsTitle}>Horários / recorrências</div>
        <Button
          scheme="primary"
          variant="outline"
          leftIcon={MdAddCircle}
          onClick={addSlot}
          disabled={!hasStart}
        >
          Adicionar horário
        </Button>
      </div>

      <div className={styles.slotsList}>
        <SortableContainer items={sortableSlots} onReorder={reorderSlots} axis="y">
          <AnimatePresence initial={false}>
            {periodSlotsArray.fields.map((field, idx) => (
              <SortableItemWrapper key={field.id} id={field.id} dragHandlePosition="left" axis="y">
                <SlotRow
                  index={idx}
                  field={field}
                  remove={() => handleRemove(field.id)}
                  onUpdate={(next) => handleUpdate(field.id, next)}
                  isExpanded={isSlotExpanded(field.id)}
                  onToggleExpanded={() => toggleSlotExpanded(field.id)}
                />
              </SortableItemWrapper>
            ))}
          </AnimatePresence>
        </SortableContainer>
      </div>

      <ComputeEventPeriodSummary
        values={{
          ...(period as EventPeriod),
          slots: (period.slots ?? []) as EventPeriod["slots"],
        }}
      />
    </div>
  );
};

export default EventScheduleFormSection;
