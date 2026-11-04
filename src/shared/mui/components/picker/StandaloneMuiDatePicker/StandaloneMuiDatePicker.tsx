import React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { parseISO, format, isValid } from "date-fns";
import { StandaloneMuiDatePickerProps } from "./types";

const StandaloneMuiDatePicker: React.FC<StandaloneMuiDatePickerProps> = ({
  value,
  onChange,
  placeholder,
  disabled = false,
  readOnly = false,
  disablePast = false,
  clearable = false,
  minDate,
  maxDate,
  textFieldSx,
  className,
}) => {
  // Converte string ISO para Date (ou null)
  const valueDate = React.useMemo(() => {
    if (!value || value === "") return null;

    try {
      const parsed = parseISO(value);
      return isValid(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }, [value]);

  const handleChange = (newVal: Date | null) => {
    if (!newVal || !isValid(newVal)) {
      onChange("");
      return;
    }

    // Converte Date para string ISO (yyyy-MM-dd)
    onChange(format(newVal, "yyyy-MM-dd"));
  };

  return (
    <DatePicker
      value={valueDate}
      onChange={handleChange}
      disabled={disabled}
      readOnly={readOnly}
      disablePast={disablePast}
      minDate={minDate ? parseISO(minDate) : undefined}
      maxDate={maxDate ? parseISO(maxDate) : undefined}
      slotProps={{
        field: { clearable },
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

export default StandaloneMuiDatePicker;
