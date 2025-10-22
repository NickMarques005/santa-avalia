import { Controller } from "react-hook-form";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { parseISO, format } from "date-fns";
import type { MuiDatePickerProps } from "./types";
import { SxProps } from "@mui/material";
import { Theme } from "@mui/system";

export default function MuiDatePicker<TFormValues>({
  name,
  control,
  label,
  disablePast = false,
  minDate,
  textFieldSx,
  slotProps
}: MuiDatePickerProps<TFormValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const valueDate = field.value ? parseISO(String(field.value)) : null;

        return (
          <DatePicker
            value={valueDate}
            onChange={(newVal) => {
              if (!newVal) {
                field.onChange("");
                return;
              }
              field.onChange(format(newVal as Date, "yyyy-MM-dd"));
            }}
            disablePast={disablePast}
            minDate={minDate ? parseISO(minDate) : undefined}
            slotProps={{
              ...slotProps,
              textField: {
                ...slotProps?.textField,
                label,
                size: "small",
                sx: [
                  slotProps?.textField?.sx,
                  textFieldSx,
                ].filter(Boolean) as SxProps<Theme>,
              },
            }}
          />
        );
      }}
    />
  );
}