import React from "react";
import { useFormContext, useWatch } from "react-hook-form";
import styles from "./SlotRow.module.scss";
import WeekdayPicker from "../WeekdayPicker";
import { SlotRowProps } from "./types";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { EventPeriodFormFields } from "../../types";
import { formatDate_ddMMyyyy } from "@/shared/utils/date/formatDate";
import {
  LuArrowRight,
  LuArrowDown,
  LuTrash,
  LuChevronUp,
  LuChevronDown,
} from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import MuiDatePicker from "@/shared/mui/components/picker/MuiDatePicker";
import MuiTimePicker from "@/shared/mui/components/picker/MuiTimePicker";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import clsx from "clsx";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { formatTimeString } from "@/shared/utils/date/formatTime";

const WEEKDAY_SHORT_NAMES: Record<number, string> = {
  0: "Dom",
  1: "Seg",
  2: "Ter",
  3: "Qua",
  4: "Qui",
  5: "Sex",
  6: "Sáb",
};

const RECURRENCE_LABELS: Record<EventPeriodSlot["recurrence"], string> = {
  single: "Data específica",
  daily: "Diariamente",
  weekly: "Semanal",
};

const SlotRow: React.FC<SlotRowProps> = ({
  index,
  field,
  remove,
  onUpdate,
  isExpanded,
  onToggleExpanded,
}) => {
  const { control } = useFormContext<EventPeriodFormFields>();
  const { isMobileLargeDown, isMobileDown } = useResponsive();

  const slot = useWatch({
    control,
    name: `period.slots.${index}` as `period.slots.${number}`,
  }) as unknown as EventPeriodSlot | undefined;

  const period = useWatch({ control, name: "period" });
  const startDate = period?.startDate;
  const endDate = period?.endDate;
  const isSingleDay = !endDate || endDate === startDate;

  console.log(`${index} slot:`, field.id);

  if (!slot) return null;

  const formattedStartDate = startDate
    ? (formatDate_ddMMyyyy(startDate) ?? "—")
    : "—";

  const handleRecurrenceChange = (
    recurrence: EventPeriodSlot["recurrence"],
  ) => {
    const base = {
      id: slot.id,
      startTime: slot.startTime,
      endTime: slot.endTime,
      meta: slot.meta,
    };
    if (recurrence === "single") {
      onUpdate({ ...base, recurrence: "single", date: startDate ?? "" });
    } else if (recurrence === "weekly") {
      onUpdate({ ...base, recurrence: "weekly", weekdays: [] });
    } else {
      onUpdate({ ...base, recurrence: "daily", weekdays: [] });
    }
  };

  const handleDateChange = (date: string) => {
    if (slot.recurrence !== "single") return;
    onUpdate({ ...slot, date });
  };

  const handleWeekdaysChange = (weekdays: number[]) => {
    if (slot.recurrence !== "weekly") return;
    onUpdate({ ...slot, weekdays });
  };

  const handleEffectiveStartDateChange = (date: string) => {
    onUpdate({ ...slot, effectiveStartDate: date || undefined });
  };

  const handleEffectiveEndDateChange = (date: string) => {
    onUpdate({ ...slot, effectiveEndDate: date || undefined });
  };

  const handleStartTimeChange = (startTime: string) => {
    onUpdate({ ...slot, startTime });
  };

  const handleEndTimeChange = (endTime: string) => {
    onUpdate({ ...slot, endTime });
  };

  const handleTitleChange = (title: string) => {
    onUpdate({ ...slot, meta: { ...slot.meta, title } });
  };

  const slotDate = slot.recurrence === "single" ? slot.date : undefined;
  const dateMaxWidth = isMobileLargeDown ? "100%" : "180px";

  const summaryParts: string[] = [];

  if (isSingleDay) {
    summaryParts.push(formattedStartDate);
  } else if (slot.recurrence === "single") {
    summaryParts.push(
      slot.date ? (formatDate_ddMMyyyy(slot.date) ?? "Sem data") : "Sem data",
    );
  } else if (slot.recurrence === "weekly") {
    const days = (slot.weekdays ?? [])
      .map((w) => WEEKDAY_SHORT_NAMES[w])
      .join(", ");
    summaryParts.push(days || "Nenhum dia selecionado");
  } else {
    summaryParts.push(RECURRENCE_LABELS.daily);
  }

  summaryParts.push(
    `${formatTimeString(slot.startTime)} - ${formatTimeString(slot.endTime)}`,
  );

  const recurrenceLabel = isSingleDay
    ? RECURRENCE_LABELS.single
    : RECURRENCE_LABELS[slot.recurrence];

  const summaryText = `${recurrenceLabel} · ${summaryParts.join(" · ")}`;

  return (
    <div className={clsx(styles.slotRow, !isExpanded && styles.collapsed)}>
      <div className={styles.slotOuterRow}>
        <div className={styles.slotContent}>
          <div className={styles.slotTitleRow}>
            <FormInputField
              id={`slot-title-${slot.id}`}
              value={slot.meta?.title ?? ""}
              onChange={(e) => handleTitleChange(e?.target?.value ?? e)}
              placeholder="Ex: Apresentação de projetos A"
              theme="default"
              title="Nome do horário"
              showTitle
            />

            {!isMobileLargeDown && (
              <IconToggleButton
                icon={isExpanded ? LuChevronUp : LuChevronDown}
                iconSize={18}
                ariaLabel={isExpanded ? "Recolher horário" : "Expandir horário"}
                scheme="neutral"
                variant="outline"
                size="md"
                radius="circle"
                onClick={onToggleExpanded}
                className={styles.toggleButton}
              />
            )}
          </div>

          {!isExpanded && (
            <div className={styles.collapsedSummary}>{summaryText}</div>
          )}

          {isExpanded && (
            <div className={styles.slotBody}>
              <div className={styles.slotFields}>
                {!isSingleDay ? (
                  <FormControl fullWidth size="small">
                    <InputLabel id={`recurrence-label-${index}`}>
                      Recorrência
                    </InputLabel>
                    <Select
                      labelId={`recurrence-label-${index}`}
                      label="Recorrência"
                      value={slot.recurrence}
                      onChange={(e) =>
                        handleRecurrenceChange(
                          e.target.value as EventPeriodSlot["recurrence"],
                        )
                      }
                    >
                      <MenuItem value="daily">Diariamente</MenuItem>
                      <MenuItem value="weekly">Semanal (dias)</MenuItem>
                      <MenuItem value="single">Data específica</MenuItem>
                    </Select>
                  </FormControl>
                ) : (
                  <div className={styles.singleDayLabel}>
                    <div className={styles.singleDayTitle}>Horário do dia</div>
                    <div className={styles.singleDayDate}>
                      {formattedStartDate}
                    </div>
                  </div>
                )}

                <div className={styles.dateTimeGroup}>
                  {!isSingleDay && slot.recurrence === "single" && (
                    <MuiDatePicker
                      value={slotDate}
                      onChange={handleDateChange}
                      title="Data"
                      showTitle
                      theme="default"
                      maxWidth={dateMaxWidth}
                    />
                  )}

                  {isSingleDay && (
                    <MuiDatePicker
                      value={startDate}
                      onChange={() => {}}
                      title="Data"
                      showTitle
                      theme="default"
                      disabled
                      maxWidth={dateMaxWidth}
                    />
                  )}

                  {slot.recurrence === "weekly" && !isSingleDay && (
                    <div className={styles.weekdaysField}>
                      <span className={styles.fieldLabel}>Dias</span>
                      <WeekdayPicker
                        value={slot.weekdays ?? []}
                        onChange={handleWeekdaysChange}
                      />
                    </div>
                  )}

                  {slot.recurrence === "daily" && !isSingleDay && (
                    <div className={styles.effectiveRangeGroup}>
                      <span className={styles.fieldLabel}>
                        Vigência (opcional)
                      </span>
                      <div className={styles.effectiveRangeInputs}>
                        <MuiDatePicker
                          value={slot.effectiveStartDate ?? undefined}
                          onChange={handleEffectiveStartDateChange}
                          title="A partir de"
                          showTitle
                          theme="default"
                          minDate={startDate ?? undefined}
                          maxDate={slot.effectiveEndDate ?? endDate ?? undefined}
                          maxWidth={dateMaxWidth}
                        />
                        <MuiDatePicker
                          value={slot.effectiveEndDate ?? undefined}
                          onChange={handleEffectiveEndDateChange}
                          title="Até"
                          showTitle
                          theme="default"
                          minDate={slot.effectiveStartDate ?? startDate ?? undefined}
                          maxDate={endDate ?? undefined}
                          maxWidth={dateMaxWidth}
                        />
                      </div>
                    </div>
                  )}

                  <div className={styles.timeRow}>
                    <span className={styles.fieldLabel}>Horário</span>
                    <div className={styles.timeInputsGroup}>
                      <MuiTimePicker
                        value={slot.startTime}
                        onChange={handleStartTimeChange}
                        minutesStep={15}
                        textFieldSx={
                          isMobileDown ? { width: "100%" } : { width: 120 }
                        }
                      />
                      <span className={styles.timeSeparator}>
                        {isMobileDown ? <LuArrowDown /> : <LuArrowRight />}
                      </span>
                      <MuiTimePicker
                        value={slot.endTime}
                        onChange={handleEndTimeChange}
                        minutesStep={15}
                        textFieldSx={
                          isMobileDown ? { width: "100%" } : { width: 120 }
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.slotActions}>
          {isMobileLargeDown ? (
            <>
              <Button
                leftIcon={isExpanded ? LuChevronUp : LuChevronDown}
                scheme="neutral"
                variant="outline"
                size="md"
                radius="pill"
                onClick={onToggleExpanded}
                className={styles.toggleButtonMobile}
              >
                {isExpanded ? "Recolher" : "Expandir"}
              </Button>
              <Button
                leftIcon={LuTrash}
                scheme="danger"
                variant="outline"
                size="md"
                radius="pill"
                onClick={remove}
                className={styles.deleteButton}
              >
                Remover
              </Button>
            </>
          ) : (
            <Button
              leftIcon={LuTrash}
              scheme="danger"
              variant="outline"
              size="md"
              radius="circle"
              iconOnly
              aria-label="Remover horário"
              onClick={remove}
              className={styles.deleteButton}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SlotRow;