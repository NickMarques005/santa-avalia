// PeriodSection.tsx (atualizado)
import React from "react";
import { AnimatePresence } from "framer-motion";
import FormSection from "@/shared/components/form/FormSection";
import FormRow from "@/shared/components/form/FormRow";
import styles from "./PeriodSection.module.scss";
import DateInputsRow from "./components/DateInputsRow";
import SlotRow from "./components/SlotRow/component";
import ComputeSummary from "./components/ComputeSummary";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { EventPeriod, EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { usePeriodSlotsBehavior } from "./hooks/usePeriodSlotsBehavior";

const PeriodSection: React.FC = () => {
  const { periodSlotsArray, addSlot, removeSlot, hasStart, period } = usePeriodSlotsBehavior();

  return (
    <FormSection title="Período" description="Defina o período do evento e adicione horários/recorrências.">
      <FormRow cols={1}>
        <DateInputsRow />
      </FormRow>

      <div className={styles.slotsHeader}>
        <div className={styles.slotsTitle}>Horários / recorrências</div>
        <SecondaryButton
          iconLeftName="MdAddCircle"
          text="Adicionar horário"
          onClick={addSlot}
          variant="outlined"
          disabled={!hasStart}
        />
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
    </FormSection>
  );
};

export default PeriodSection;