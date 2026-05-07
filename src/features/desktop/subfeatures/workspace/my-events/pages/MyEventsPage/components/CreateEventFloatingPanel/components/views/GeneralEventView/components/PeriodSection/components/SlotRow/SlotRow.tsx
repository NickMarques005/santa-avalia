import React, { useEffect } from "react";
import { Controller, useFormContext, FieldPath } from "react-hook-form";
import styles from "./SlotRow.module.scss";
import WeekdayPicker from "../WeekdayPicker";
import { SlotRowProps } from "./types";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import MuiDatePicker from "@/shared/mui/components/picker/MuiDatePicker";
import MuiTimePicker from "@/shared/mui/components/picker/MuiTimePicker";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { formatDate_ddMMyyyy } from "@/shared/utils/date/formatDate";
import { LuTrash } from "react-icons/lu";

const SlotRow: React.FC<SlotRowProps> = ({ index, field, remove }) => {
  const { control, watch, setValue, getValues } =
    useFormContext<CreateEventFormValues>();
  const base = `period.slots.${index}`;
  const recurrencePath = `${base}.recurrence`;
  const datePath = `${base}.date`;
  const weekdaysPath = `${base}.weekdays`;
  const startTimePath = `${base}.startTime`;
  const endTimePath = `${base}.endTime`;
  const period = watch("period") ?? {
    startDate: "",
    endDate: "",
  };
  const startDate = period?.startDate;
  const endDate = period?.endDate;

  // pega o slot atual via watch para ler propriedades como date/recurrence etc
  const slot = watch(
    base as unknown as FieldPath<CreateEventFormValues>,
  ) as unknown as Partial<
    EventPeriodSlot & {
      date?: string;
    }
  >;

  // lê recurrence a partir do watch (cast pragmático)
  const recurrence = (slot?.recurrence ?? undefined) as
    | EventPeriodSlot["recurrence"]
    | undefined;
  const isSingleDay = !endDate || endDate === startDate;
  const formattedStartDate = startDate
    ? (formatDate_ddMMyyyy(startDate) ?? "—")
    : "—";
  useEffect(() => {
    // 1) Se for single-day: garantir recurrence = 'single' e preencher date com startDate se não existir
    //    (mantém comportamento anterior)
    if (isSingleDay) {
      setValue(
        recurrencePath as unknown as FieldPath<CreateEventFormValues>,
        "single",
        {
          shouldDirty: true,
          shouldValidate: true,
        },
      );
      const existingDate = getValues(
        datePath as unknown as FieldPath<CreateEventFormValues>,
      );
      if (!existingDate && startDate) {
        setValue(
          datePath as unknown as FieldPath<CreateEventFormValues>,
          startDate,
          {
            shouldDirty: true,
            shouldValidate: true,
          },
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSingleDay, startDate]); // rodar quando a definição single-day mudar ou startDate mudar

  useEffect(() => {
    // 2) Caso o usuário troque o recurrence para "single" (em multi-day),
    //    preenchermos a date com startDate se ela estiver vazia.
    //    Observamos recurrence + startDate + slot.date.
    if (recurrence === "single") {
      const existingDate = slot?.date;
      if (!existingDate && startDate) {
        setValue(
          datePath as unknown as FieldPath<CreateEventFormValues>,
          startDate,
          {
            shouldDirty: true,
            shouldValidate: true,
          },
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recurrence, startDate]);

  // opcional: debug
  // useEffect(() => console.log(`[SlotRow ${index}] slot`, slot), [slot]);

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
        {/* Data específica (quando allowed) */}
        {!isSingleDay && recurrence === "single" && (
          <MuiDatePicker<CreateEventFormValues>
            control={control}
            name={datePath as unknown as keyof CreateEventFormValues}
            label="Data específica"
            textFieldSx={{
              width: 180,
            }}
          />
        )}

        {/* Em single-day: mostramos data fixa (desabilitada) */}
        {isSingleDay && (
          <div
            style={{
              marginBottom: 8,
            }}
          >
            <MuiDatePicker<CreateEventFormValues>
              control={control}
              name={datePath as unknown as keyof CreateEventFormValues}
              label="Data"
              slotProps={{
                textField: {
                  disabled: true,
                },
              }}
              textFieldSx={{
                width: 180,
              }}
            />
          </div>
        )}

        {/* Weekday picker */}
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
                {
                  shouldDirty: true,
                },
              )
            }
          />
        )}

        {/* Horários */}
        <div className={styles.timeRow}>
          <MuiTimePicker<CreateEventFormValues>
            control={control}
            name={startTimePath as unknown as keyof CreateEventFormValues}
            label="Início"
            minutesStep={15}
            textFieldSx={{
              width: 120,
            }}
          />
          <span className={styles.timeSeparator}>→</span>
          <MuiTimePicker<CreateEventFormValues>
            control={control}
            name={endTimePath as unknown as keyof CreateEventFormValues}
            label="Fim"
            minutesStep={15}
            textFieldSx={{
              width: 120,
            }}
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className={styles.slotRight}>
        <button
          type="button"
          className={styles.removeBtn}
          onClick={() => remove()}
          aria-label="Remover horário"
        >
          <LuTrash size={16} color="#fff" />
        </button>
      </div>
    </div>
  );
};

export default SlotRow;
