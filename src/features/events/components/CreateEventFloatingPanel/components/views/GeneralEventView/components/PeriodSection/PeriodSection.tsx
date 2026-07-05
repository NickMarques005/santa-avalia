import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import { AnimatePresence } from "framer-motion";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Row from "@/shared/components/composition/row/Row";
import styles from "./PeriodSection.module.scss";
import DateInputsRow from "./components/DateInputsRow";
import SlotRow from "./components/SlotRow/SlotRow";
import ComputeSummary from "./components/ComputeSummary";
import {
  EventPeriod,
  EventPeriodSlot,
} from "@/shared/types/features/period/period.types";
import { usePeriodSlotsBehavior } from "./hooks/usePeriodSlotsBehavior";
import { MdAddCircle } from "react-icons/md";

const PeriodSection: React.FC = () => {
  const { periodSlotsArray, addSlot, removeSlot, hasStart, period } =
    usePeriodSlotsBehavior();

  return (
    <ContentSection
      title="Período"
      description="Defina o período do evento e adicione horários/recorrências."
    >
      <Row cols={1}>
        <DateInputsRow />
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
        <AnimatePresence initial={false}>
          {periodSlotsArray.fields.map((field, idx) => (
            <SlotRow
              key={field.id ?? idx}
              index={idx}
              field={field as EventPeriodSlot}
              remove={() => removeSlot(idx)}
            />
          ))}
        </AnimatePresence>
      </div>

      <ComputeSummary values={period as EventPeriod} />
    </ContentSection>
  );
};

export default PeriodSection;
