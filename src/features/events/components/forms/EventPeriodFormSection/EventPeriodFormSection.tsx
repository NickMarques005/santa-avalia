import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import { AnimatePresence } from "framer-motion";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Row from "@/shared/components/composition/row/Row";
import styles from "./EventPeriodFormSection.module.scss";
import DateInputsRow from "./components/DateInputsRow";
import SlotRow from "./components/SlotRow/SlotRow";
import ComputeEventPeriodSummary from "@/features/events/components/ComputeEventPeriodSummary";
import {
  EventPeriod,
  EventPeriodSlot,
} from "@/shared/types/features/period/period.types";
import { usePeriodSlotsBehavior } from "./hooks/usePeriodSlotsBehavior";
import { useSlotControls } from "./hooks/useSlotControls";
import { useSyncSlotsWithPeriodDates } from "./hooks/useSyncSlotsWithPeriodDates";
import { MdAddCircle } from "react-icons/md";
import SortableContainer from "@/shared/components/utility/drag/SortableContainer";
import SortableItemWrapper from "@/shared/components/utility/drag/SortableItemWrapper";

const EventPeriodFormSection: React.FC = () => {
  const {
    periodSlotsArray,
    addSlot,
    removeSlot,
    updateSlot,
    reorderSlots,
    hasStart,
    period,
  } = usePeriodSlotsBehavior();

  // Trocar início/término do período leva junto os horários de data única
  useSyncSlotsWithPeriodDates(periodSlotsArray as never);

  const { isSlotExpanded, toggleSlotExpanded, handleRemove, handleUpdate } =
    useSlotControls({ removeSlot, updateSlot });

  const sortableSlots = periodSlotsArray.fields as unknown as EventPeriodSlot[];

  return (
    <ContentSection
      title="Período"
      description="Defina o período do evento e adicione horários/recorrências."
    >
      <Row cols={1}>
        <DateInputsRow periodSlotsArray={periodSlotsArray} />
      </Row>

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
        <SortableContainer
          items={sortableSlots}
          onReorder={reorderSlots}
          axis="y"
        >
          <AnimatePresence initial={false}>
            {periodSlotsArray.fields.map((field, idx) => (
              <SortableItemWrapper
                key={field.id}
                id={field.id}
                dragHandlePosition="left"
                axis="y"
              >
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
    </ContentSection>
  );
};

export default EventPeriodFormSection;
