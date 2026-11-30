import React, { useMemo } from "react";
import StandaloneMuiDatePicker from "@/shared/mui/components/picker/StandaloneMuiDatePicker";
import StandaloneMuiTimePicker from "@/shared/mui/components/picker/StandaloneMuiTimePicker";
import {
  formatEventScheduleDateTime,
  getEventTimezoneLabel,
} from "@/features/events/helpers/formatEventSchedule.helper";
import {
  addMinutesToIso,
  isoToZonedParts,
  zonedPartsToIso,
} from "@/features/events/subfeatures/live/helpers/eventZonedTime.helper";
import { EXTEND_PRESET_MINUTES } from "@/features/events/constants/liveLifecycle.constants";
import styles from "./LiveExtendEventFields.module.scss";

interface LiveExtendEventFieldsProps {
  // Fim que vale hoje (já com prorrogação anterior) — base dos chips e piso do novo término.
  currentEndAt: string;
  timezone: string;
  // Novo término escolhido (ISO) ou null enquanto não escolheu.
  value: string | null;
  onChange: (iso: string | null) => void;
  disabled?: boolean;
}

// Seletor do novo término: chips "+15/+30/+60 min" sobre o fim ATUAL e, para qualquer outro horário, data e
// hora livres. Tudo é lido e exibido no fuso do evento (não no do navegador) — é nele que o agendador age.
const LiveExtendEventFields: React.FC<LiveExtendEventFieldsProps> = ({
  currentEndAt,
  timezone,
  value,
  onChange,
  disabled = false,
}) => {
  const tzLabel = getEventTimezoneLabel(timezone);
  const parts = useMemo(() => isoToZonedParts(value, timezone), [value, timezone]);
  const currentParts = useMemo(() => isoToZonedParts(currentEndAt, timezone), [currentEndAt, timezone]);

  const handleDateChange = (date: string) => {
    if (!date) return onChange(null);
    // sem horário escolhido ainda, mantém o do término atual (só a data muda)
    onChange(zonedPartsToIso(date, parts?.time ?? currentParts?.time ?? "00:00", timezone));
  };

  const handleTimeChange = (time: string) => {
    if (!time) return onChange(null);
    onChange(zonedPartsToIso(parts?.date ?? currentParts?.date ?? "", time, timezone));
  };

  const isBeforeCurrent = !!value && Date.parse(value) <= Date.parse(currentEndAt);

  return (
    <div className={styles.container}>
      <p className={styles.current}>
        Término atual: <strong>{formatEventScheduleDateTime(currentEndAt, timezone)}</strong> ({tzLabel})
      </p>

      <div className={styles.presets} role="group" aria-label="Estender o término em">
        {EXTEND_PRESET_MINUTES.map((minutes) => {
          const target = addMinutesToIso(currentEndAt, minutes);
          return (
            <button
              key={minutes}
              type="button"
              className={target && value === target ? `${styles.chip} ${styles.chipActive}` : styles.chip}
              onClick={() => onChange(target)}
              disabled={disabled}
            >
              +{minutes} min
            </button>
          );
        })}
      </div>

      <div className={styles.pickers}>
        <StandaloneMuiDatePicker
          value={parts?.date ?? ""}
          onChange={handleDateChange}
          placeholder="Data"
          minDate={currentParts?.date}
          disabled={disabled}
        />
        <StandaloneMuiTimePicker
          value={parts?.time ?? ""}
          onChange={handleTimeChange}
          placeholder="Hora"
          minutesStep={1}
          disabled={disabled}
        />
      </div>

      {value && !isBeforeCurrent && (
        <p className={styles.preview}>
          Novo término: <strong>{formatEventScheduleDateTime(value, timezone)}</strong> ({tzLabel})
        </p>
      )}
      {isBeforeCurrent && (
        <p className={styles.error} role="alert">
          O novo término precisa ser depois do término atual.
        </p>
      )}
    </div>
  );
};

export default LiveExtendEventFields;
