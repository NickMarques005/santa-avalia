import { Controller } from "react-hook-form";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { format } from "date-fns";
import type { MuiTimePickerProps } from "./types";

function timeStringToDate(time?: string | null) {
  if (!time) return null;
  const [hh, mm] = time.split(":").map((n) => parseInt(n, 10));
  const d = new Date();
  d.setHours(isNaN(hh) ? 0 : hh, isNaN(mm) ? 0 : mm, 0, 0);
  return d;
}

export default function MuiTimePicker<TFormValues>({
  name,
  control,
  label,
  minutesStep = 15,
  textFieldSx,
}: MuiTimePickerProps<TFormValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const valueDate = timeStringToDate(field.value as string | undefined);

        return (
          <TimePicker
            value={valueDate}
            onChange={(newVal) => {
              if (!newVal) {
                field.onChange("");
                return;
              }
              field.onChange(format(newVal as Date, "HH:mm"));
            }}
            minutesStep={minutesStep}
            slotProps={{
              textField: {
                label,
                size: "small",
                sx: textFieldSx,
              },
            }}
          />
        );
      }}
    />
  );
}
