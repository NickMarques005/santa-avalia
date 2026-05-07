import React from "react";
import { useFormContext } from "react-hook-form";
import styles from "./DateInputsRow.module.scss";
import MuiDatePicker from "@/shared/mui/components/picker/MuiDatePicker";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { useToggleMultiDay } from "./hooks/useToggleMultiDay";

const DateInputsRow: React.FC = () => {
  const { control, watch } = useFormContext<CreateEventFormValues>();
  const period = watch("period") ?? { startDate: "", endDate: "" };
  const hasEndDate = !!period.endDate && period.endDate !== "";
  const { handleToggle } = useToggleMultiDay();

  const startDateLabel = hasEndDate ? "Data de início" : "Data do evento";

  return (
    <div className={styles.globalDatesRow}>
      <div className={styles.globalDate}>
        <div className={styles.startDateContainer}>
          <MuiDatePicker
            control={control}
            name="period.startDate"
            label={startDateLabel}
          />
          {hasEndDate && (
            <div className={styles.endDateContainer}>
              <MuiDatePicker
                control={control}
                name="period.endDate"
                label="Data de término"
              />
            </div>
          )}
        </div>

        <FormControlRow
          label="Evento com mais de um dia?"
          description="Habilite a duração de seu evento para mais de um dia"
          control={
            <MuiSwitchButton
              checked={hasEndDate}
              onChange={(_, checked) => handleToggle(checked)}
              slotProps={{
                input: { "aria-label": "Evento tem mais de um dia?" },
              }}
              size="small"
            />
          }
          compact
        />
      </div>
    </div>
  );
};

export default DateInputsRow;
