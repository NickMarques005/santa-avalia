import { Controller, FieldValues } from "react-hook-form";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { format, isValid } from "date-fns";
import type { MuiTimePickerProps } from "./types";

function timeStringToDate(time?: string | null): Date | null {
  if (!time) return null;
  const [hh, mm] = time.split(":").map((n) => parseInt(n, 10));
  if (Number.isNaN(hh)) return null;
  const d = new Date(2000, 0, 1, 0, 0, 0, 0);
  d.setHours(hh, Number.isNaN(mm) ? 0 : mm, 0, 0);
  return d;
}

function MuiTimePicker<TFieldValues extends FieldValues = FieldValues>(
  props: MuiTimePickerProps<TFieldValues>,
) {
  const { label, disabled, minutesStep = 15, textFieldSx, className } = props;

  if (props.controlled) {
    return (
      <Controller
        control={props.control}
        name={props.name}
        render={({ field }) => {
          const valueDate = timeStringToDate(field.value as string | undefined);
          return (
            <TimePicker
              value={valueDate}
              onChange={(newVal) => {
                if (!newVal || !isValid(newVal as Date)) {
                  field.onChange("");
                  return;
                }
                field.onChange(format(newVal as Date, "HH:mm"));
              }}
              disabled={disabled}
              minutesStep={minutesStep}
              timeSteps={{ hours: 1, minutes: minutesStep }}
              slotProps={{
                textField: {
                  label,
                  size: "small",
                  sx: textFieldSx,
                  className,
                  inputRef: field.ref,
                  onBlur: field.onBlur,
                },
              }}
            />
          );
        }}
      />
    );
  }

  const valueDate = timeStringToDate(props.value);

  return (
    <TimePicker
      value={valueDate}
      onChange={(newVal) => {
        if (!newVal || !isValid(newVal as Date)) {
          props.onChange?.("");
          return;
        }
        props.onChange?.(format(newVal as Date, "HH:mm"));
      }}
      disabled={disabled}
      minutesStep={minutesStep}
      timeSteps={{ hours: 1, minutes: minutesStep }}
      slotProps={{
        textField: {
          label,
          size: "small",
          sx: textFieldSx,
          className,
        },
      }}
    />
  );
}

export default MuiTimePicker;