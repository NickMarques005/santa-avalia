import React from "react";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { format, isValid } from "date-fns";
import { StandaloneMuiTimePickerProps } from "./types";

/**
 * Converte string de tempo "HH:mm" para Date
 */
function timeStringToDate(time?: string | null): Date | null {
  if (!time || time === "") return null;

  try {
    const [hh, mm] = time.split(":").map((n) => parseInt(n, 10));

    if (isNaN(hh) || isNaN(mm)) return null;

    const d = new Date();
    d.setHours(hh, mm, 0, 0);

    return isValid(d) ? d : null;
  } catch {
    return null;
  }
}

const StandaloneMuiTimePicker: React.FC<StandaloneMuiTimePickerProps> = ({
  value,
  onChange,
  placeholder,
  disabled = false,
  readOnly = false,
  minutesStep = 15,
  textFieldSx,
  className,
}) => {
  // Converte string "HH:mm" para Date
  const valueDate = React.useMemo(() => {
    return timeStringToDate(value);
  }, [value]);

  const handleChange = (newVal: Date | null) => {
    if (!newVal || !isValid(newVal)) {
      onChange("");
      return;
    }

    // Converte Date para string "HH:mm"
    onChange(format(newVal, "HH:mm"));
  };

  return (
    <TimePicker
      value={valueDate}
      onChange={handleChange}
      disabled={disabled}
      readOnly={readOnly}
      minutesStep={minutesStep}
      slotProps={{
        textField: {
          placeholder,
          size: "small",
          fullWidth: true,
          sx: textFieldSx,
          className,
        },
      }}
    />
  );
};

export default StandaloneMuiTimePicker;
