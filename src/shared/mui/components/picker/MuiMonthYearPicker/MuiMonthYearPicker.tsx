import React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { MuiMonthYearPickerProps } from "./types";

const pickerSx = {
  "& .MuiPickersOutlinedInput-root, & .MuiInputBase-root": {
    background: "transparent",
    border: "none !important",
    boxShadow: "none !important",
    padding: 0,
    cursor: "pointer",
  },
  "& .MuiOutlinedInput-notchedOutline": { border: "none !important" },
  "& .MuiPickersSectionList-root": { padding: 0 },
  "& .MuiPickersInputBase-sectionsContainer": {
    fontSize: "1rem",
    fontWeight: 600,
    color: "inherit",
    pointerEvents: "none",
  },
  "& .MuiInputAdornment-root": { display: "none" },
};

const MuiMonthYearPicker: React.FC<MuiMonthYearPickerProps> = ({
  value,
  onSelect,
  minDate,
  maxDate,
  disabled,
  sx,
}) => {
  return (
    <DatePicker
      value={value}
      onChange={(newVal) => {
        if (newVal) onSelect(newVal as Date);
      }}
      views={["year", "month"]}
      openTo="month"
      minDate={minDate}
      maxDate={maxDate}
      disabled={disabled}
      format="MMMM 'de' yyyy"
      slotProps={{
        textField: {
          sx: { ...pickerSx, ...sx },
        },
      }}
    />
  );
};

export default MuiMonthYearPicker;
