import React, { useEffect } from "react";
import { Controller, useFormContext, FieldPath } from "react-hook-form";
import styles from "./SlotRow.module.scss";
import WeekdayPicker from "../WeekdayPicker";
import { SlotRowProps } from "./types";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import MuiTimePicker from "@/shared/mui/components/picker/MuiTimePicker";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { formatDate_ddMMyyyy } from "@/shared/utils/date/formatDate";
import { LuTrash } from "react-icons/lu";
import MuiDatePicker from "@/shared/mui/components/picker/MuiDatePicker";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";

const SlotRow: React.FC<SlotRowProps> = ({ index, field, remove }) => {
  const { control, watch, setValue, getValues } =
    useFormContext<CreateEventFormValues>();
  const base = `period.slots.${index}`;
  const recurrencePath = `${base}.recurrence`;
  const datePath = `${base}.date`;
  const weekdaysPath = `${base}.weekdays`;
  const startTimePath = `${base}.startTime`;
  const endTimePath = `${base}.endTime`;
  const period = watch("period") ?? { startDate: "", endDate: "" };
  const startDate = period?.startDate;
  const endDate = period?.endDate;

  const slot = watch(
    base as unknown as FieldPath<CreateEventFormValues>,
  ) as unknown as Partial<EventPeriodSlot & { date?: string }>;

  const recurrence = (slot?.recurrence ?? undefined) as
    | EventPeriodSlot["recurrence"]
    | undefined;
  const isSingleDay = !endDate || endDate === startDate;
  const formattedStartDate = startDate
    ? (formatDate_ddMMyyyy(startDate) ?? "—")
    : "—";

  useEffect(() => {
    if (isSingleDay) {
      setValue(
        recurrencePath as unknown as FieldPath<CreateEventFormValues>,
        "single",
        { shouldDirty: true, shouldValidate: true },
      );
      const existingDate = getValues(
        datePath as unknown as FieldPath<CreateEventFormValues>,
      );
      if (!existingDate && startDate) {
        setValue(
          datePath as unknown as FieldPath<CreateEventFormValues>,
          startDate,
          { shouldDirty: true, shouldValidate: true },
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSingleDay, startDate]);

  useEffect(() => {
    if (recurrence === "single") {
      const existingDate = slot?.date;
      if (!existingDate && startDate) {
        setValue(
          datePath as unknown as FieldPath<CreateEventFormValues>,
          startDate,
          { shouldDirty: true, shouldValidate: true },
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recurrence, startDate]);

  return (
    <div className={styles.slotRow}>
      {/* LEFT */}
      <div className={styles.slotLeft}>
        {!isSingleDay ? (
          <Controller
            control={control}
            name={recurrencePath as unknown as FieldPath<CreateEventFormValues>}
            defaultValue={field.recurrence}
            render={({ field: f }) => (
              <FormControl fullWidth size="small">
                <InputLabel id={`recurrence-label-${index}`}>
                  Recorrência
                </InputLabel>
                <Select
                  labelId={`recurrence-label-${index}`}
                  label="Recorrência"
                  value={f.value ?? "daily"}
                  onChange={(e) =>
                    f.onChange(e.target.value as EventPeriodSlot["recurrence"])
                  }
                >
                  <MenuItem value="daily">Diariamente</MenuItem>
                  <MenuItem value="weekly">Semanal (dias)</MenuItem>
                  <MenuItem value="single">Data específica</MenuItem>
                </Select>
              </FormControl>
            )}
          />
        ) : (
          <div className={styles.singleDayLabel}>
            <div className={styles.singleDayTitle}>Horário do dia</div>
            <div className={styles.singleDayDate}>{formattedStartDate}</div>
          </div>
        )}
      </div>

      {/* CENTER */}
      <div className={styles.slotCenter}>
        {!isSingleDay && recurrence === "single" && (
          <MuiDatePicker<CreateEventFormValues>
            control={control}
            name={datePath as unknown as FieldPath<CreateEventFormValues>}
            title="Data específica"
            showTitle
            theme="default"
            maxWidth="180px"
          />
        )}

        {isSingleDay && (
          <MuiDatePicker<CreateEventFormValues>
            control={control}
            name={datePath as unknown as FieldPath<CreateEventFormValues>}
            title="Data"
            showTitle
            theme="default"
            disabled
            maxWidth="180px"
          />
        )}

        {recurrence === "weekly" && !isSingleDay && (
          <WeekdayPicker
            value={
              (watch(
                weekdaysPath as unknown as FieldPath<CreateEventFormValues>,
              ) as number[]) || []
            }
            onChange={(arr: number[]) =>
              setValue(
                weekdaysPath as unknown as FieldPath<CreateEventFormValues>,
                arr,
                { shouldDirty: true },
              )
            }
          />
        )}

        <div className={styles.timeRow}>
          <MuiTimePicker<CreateEventFormValues>
            control={control}
            name={startTimePath as unknown as keyof CreateEventFormValues}
            label="Início"
            minutesStep={15}
            textFieldSx={{ width: 120 }}
          />
          <span className={styles.timeSeparator}>→</span>
          <MuiTimePicker<CreateEventFormValues>
            control={control}
            name={endTimePath as unknown as keyof CreateEventFormValues}
            label="Fim"
            minutesStep={15}
            textFieldSx={{ width: 120 }}
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className={styles.slotRight}>
        <IconToggleButton
          icon={LuTrash}
          iconSize={18}
          ariaLabel="Remover horário"
          scheme="danger"
          variant="outline"
          size="md"
          radius="circle"
          onClick={remove}
        />
      </div>
    </div>
  );
};

export default SlotRow;
