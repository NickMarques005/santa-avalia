import { useRef } from "react";
import { Controller, FieldValues } from "react-hook-form";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { parseISO, format, isValid } from "date-fns";
import clsx from "clsx";
import styles from "./MuiDatePicker.module.scss";
import type { MuiDatePickerProps } from "./types";

const THEME_BG_COLORS: Record<string, string> = {
  default: "#fdfdfd",
  settings: "#f8f8f8",
  form: "#fdfdfd",
  admin: "#f2f6fc",
  light: "#fff",
  ocean: "rgba(36,45,84,0.5)",
  "dark-default": "rgba(240,74,74,0.07)",
  "dark-admin": "rgba(96,144,255,0.07)",
};

const THEME_TEXT_COLORS: Record<string, string> = {
  ocean: "#e8eaf0",
  "dark-default": "#f0d0d0",
  "dark-admin": "#cdd8f8",
};

const THEME_LABEL_COLORS: Record<string, string> = {
  default: "#aaa",
  settings: "#aaa",
  form: "#aaa",
  admin: "#aaa",
  light: "#aaa",
  ocean: "rgba(180,185,210,0.55)",
  "dark-default": "rgba(220,160,160,0.5)",
  "dark-admin": "rgba(160,190,240,0.5)",
};

const THEME_LABEL_FOCUSED_COLORS: Record<string, string> = {
  default: "#f04a4a",
  settings: "#585757",
  form: "#7d7d7d",
  admin: "#6090ff",
  light: "#ff7b7b",
  ocean: "rgba(160,140,240,0.9)",
  "dark-default": "rgba(240,120,120,0.9)",
  "dark-admin": "rgba(96,144,255,0.9)",
};

function toValueDate(value?: string | null): Date | null {
  if (!value) return null;
  const parsed = parseISO(value);
  return isValid(parsed) ? parsed : null;
}

function MuiDatePicker<TFieldValues extends FieldValues = FieldValues>(
  props: MuiDatePickerProps<TFieldValues>,
) {
  const {
    label,
    placeholder,
    disablePast = false,
    minDate,
    maxDate,
    disabled,
    showTitle = false,
    title,
    titleColor = "default",
    theme = "default",
    variant = "default",
    maxWidth,
    errorMessage,
    errorMessageColor = "default",
    sx,
    className,
  } = props;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const bgColor = THEME_BG_COLORS[theme] ?? "#fdfdfd";
  const textColor = THEME_TEXT_COLORS[theme];
  const labelColor = THEME_LABEL_COLORS[theme] ?? "#aaa";
  const labelFocusedColor = THEME_LABEL_FOCUSED_COLORS[theme] ?? "#f04a4a";

  const floatingLabel = label ?? placeholder;

  const muiSx = {
    width: "100%",
    "& .MuiPickersOutlinedInput-root, & .MuiInputBase-root": {
      height: "100%",
      minHeight: "40px",
      padding: "0 1rem 0 0",
      background: "transparent",
      border: "none !important",
      outline: "none !important",
      boxShadow: "none !important",
      borderRadius: 0,
      fontSize: "0.9rem",
      color: textColor ?? "inherit",
      "&:hover": { background: "transparent" },
      "&.Mui-focused": {
        background: "transparent",
        boxShadow: "none !important",
        outline: "none !important",
        border: "none !important",
      },
    },
    "& .MuiOutlinedInput-notchedOutline, & .MuiPickersOutlinedInput-notchedOutline":
      {
        border: "none !important",
        outline: "none !important",
      },
    "& .MuiInputLabel-root": {
      fontSize: "0.875rem",
      color: labelColor,
      transform: "translate(12px, 11px) scale(1)",
      pointerEvents: "none",
      "&.MuiInputLabel-shrink": {
        transform: "translate(12px, 4px) scale(0.78)",
        color: labelColor,
      },
      "&.Mui-focused": {
        color: labelFocusedColor,
      },
    },
    "& .MuiPickersSectionList-root": {
      padding: "0 0 0 0.75rem",
    },
    "& .MuiPickersInputBase-sectionsContainer": {
      alignItems: "center",
      fontSize: "0.9rem",
      color: textColor ?? "inherit",
    },
    "& .MuiPickersSection-root": {
      fontSize: "0.9rem",
      color: textColor ?? "inherit",
    },
    "& .MuiInputBase-input": {
      padding: "14px 0 4px 0.75rem",
      fontSize: "0.9rem",
      color: textColor ?? "inherit",
      background: "transparent",
      "&::placeholder": {
        color: "transparent",
        opacity: 1,
      },
    },
    "& .MuiInputAdornment-root": {
      marginLeft: 0,
      "& .MuiButtonBase-root": {
        padding: "6px",
        color: textColor ?? "#666",
        "&:hover": { background: "transparent", opacity: 0.75 },
      },
    },
    "& fieldset": { border: "none !important" },
    ...sx,
  };

  const wrapperClasses = clsx(
    styles.container,
    theme && styles[`theme-${theme}`],
    disabled && styles.disabled,
  );

  const pickerWrapperClasses = clsx(
    styles.inputWrapper,
    variant === "flat" && styles["variant-flat"],
    className,
  );

  // Modo controlado — Controller aplicado como camada fina por cima do
  // corpo standalone abaixo (renderBody), evitando duplicar o markup.
  if (props.controlled) {
    return (
      <Controller
        control={props.control}
        name={props.name}
        render={({ field }) => {
          const valueDate = toValueDate(field.value as string | undefined);
          return (
            <DatePickerBody
              wrapperRef={wrapperRef}
              wrapperClasses={wrapperClasses}
              pickerWrapperClasses={pickerWrapperClasses}
              bgColor={bgColor}
              muiSx={muiSx}
              maxWidth={maxWidth}
              floatingLabel={floatingLabel}
              showTitle={showTitle}
              title={title}
              titleColor={titleColor}
              disablePast={disablePast}
              minDate={minDate}
              maxDate={maxDate}
              disabled={disabled}
              errorMessage={errorMessage}
              errorMessageColor={errorMessageColor}
              value={valueDate}
              onChange={(newVal) => {
                if (!newVal || !isValid(newVal)) {
                  field.onChange("");
                  return;
                }
                field.onChange(format(newVal, "yyyy-MM-dd"));
              }}
              inputRef={field.ref}
              onBlur={field.onBlur}
            />
          );
        }}
      />
    );
  }

  // Modo standalone (default) — value/onChange manuais, sem Controller.
  const valueDate = toValueDate(props.value);

  return (
    <DatePickerBody
      wrapperRef={wrapperRef}
      wrapperClasses={wrapperClasses}
      pickerWrapperClasses={pickerWrapperClasses}
      bgColor={bgColor}
      muiSx={muiSx}
      maxWidth={maxWidth}
      floatingLabel={floatingLabel}
      showTitle={showTitle}
      title={title}
      titleColor={titleColor}
      disablePast={disablePast}
      minDate={minDate}
      maxDate={maxDate}
      disabled={disabled}
      errorMessage={errorMessage}
      errorMessageColor={errorMessageColor}
      value={valueDate}
      onChange={(newVal) => {
        if (!newVal || !isValid(newVal)) {
          props.onChange?.("");
          return;
        }
        props.onChange?.(format(newVal, "yyyy-MM-dd"));
      }}
    />
  );
}

// Corpo visual compartilhado entre modo controlado e standalone — mantém o
// styling e a estrutura DOM idênticos nos dois modos, único ponto de verdade
// para o markup do DatePicker.
interface DatePickerBodyProps {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  wrapperClasses: string;
  pickerWrapperClasses: string;
  bgColor: string;
  muiSx: Record<string, unknown>;
  maxWidth?: string;
  floatingLabel?: string;
  showTitle: boolean;
  title?: string;
  titleColor: string;
  disablePast: boolean;
  minDate?: string;
  maxDate?: string;
  disabled?: boolean;
  errorMessage?: string;
  errorMessageColor: string;
  value: Date | null;
  onChange: (value: Date | null) => void;
  inputRef?: React.Ref<HTMLInputElement>;
  onBlur?: () => void;
}

function DatePickerBody({
  wrapperRef,
  wrapperClasses,
  pickerWrapperClasses,
  bgColor,
  muiSx,
  maxWidth,
  floatingLabel,
  showTitle,
  title,
  titleColor,
  disablePast,
  minDate,
  maxDate,
  disabled,
  errorMessage,
  errorMessageColor,
  value,
  onChange,
  inputRef,
  onBlur,
}: DatePickerBodyProps) {
  const hasValue = !!value;

  return (
    <div className={wrapperClasses} style={maxWidth ? { maxWidth } : undefined}>
      {showTitle && title && (
        <label className={clsx(styles.title, styles[titleColor])}>
          {title}
        </label>
      )}

      <div
        ref={wrapperRef}
        className={pickerWrapperClasses}
        style={{ backgroundColor: bgColor }}
      >
        <DatePicker
          value={value}
          onChange={onChange}
          disablePast={disablePast}
          disabled={disabled}
          minDate={
            minDate && isValid(parseISO(minDate))
              ? parseISO(minDate)
              : undefined
          }
          maxDate={
            maxDate && isValid(parseISO(maxDate))
              ? parseISO(maxDate)
              : undefined
          }
          label={floatingLabel}
          slotProps={{
            textField: {
              sx: muiSx,
              inputRef,
              onBlur,
              InputLabelProps: { shrink: hasValue || undefined },
            },
          }}
        />
      </div>

      {errorMessage && (
        <span className={clsx(styles.errorMessage, styles[errorMessageColor])}>
          {errorMessage}
        </span>
      )}
    </div>
  );
}

export default MuiDatePicker;
