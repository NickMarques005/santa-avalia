import { useRef } from "react";
import { Controller, FieldValues } from "react-hook-form";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import CircularProgress from "@mui/material/CircularProgress";
import clsx from "clsx";
import styles from "./MuiAutoCompleteInput.module.scss";
import type { AutoCompleteOption, MuiAutoCompleteInputProps } from "./types";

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

function MuiAutoCompleteInput<
  TFieldValues extends FieldValues = FieldValues,
  TOption extends AutoCompleteOption = AutoCompleteOption,
>(props: MuiAutoCompleteInputProps<TFieldValues, TOption>) {
  const {
    options,
    inputValue,
    onInputChange,
    loading = false,
    disabled = false,
    freeSolo = false,
    placeholder,
    noOptionsText = "Nenhuma opção encontrada",
    loadingText = "Carregando...",
    open,
    onOpen,
    onClose,
    getOptionLabel,
    isOptionEqualToValue,
    renderOption,
    filterOptions,
    showTitle = false,
    title,
    titleColor = "default",
    theme = "default",
    variant = "default",
    maxWidth,
    errorMessage,
    errorMessageColor = "default",
    size = "small",
    sx,
    listboxClassName,
    onKeyDown,
    inputRef: externalInputRef,
    controlled,
  } = props;

  const internalInputRef = useRef<HTMLInputElement | null>(null);
  const bgColor = THEME_BG_COLORS[theme] ?? "#fdfdfd";
  const textColor = THEME_TEXT_COLORS[theme];
  const labelColor = THEME_LABEL_COLORS[theme] ?? "#aaa";
  const labelFocusedColor = THEME_LABEL_FOCUSED_COLORS[theme] ?? "#f04a4a";
  const hasFloatingLabel = !!placeholder;

  const muiSx = {
    width: "100%",
    // root do Autocomplete — precisa ser flex para o input interno expandir
    "&.MuiAutocomplete-root": {
      width: "100%",
    },
    "& .MuiInputBase-root": {
      display: "flex",
      flexWrap: "nowrap",
      alignItems: "center",
      width: "100%",
      height: "100%",
      minHeight: size === "small" ? "40px" : "48px",
      padding: "0 !important",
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
    "& .MuiOutlinedInput-notchedOutline": {
      border: "none !important",
    },
    // sobrescreve o width:0 / min-width:30px que o MUI impõe no input do Autocomplete
    "& .MuiAutocomplete-input": {
      flex: "1 1 auto",
      width: "100% !important",
      minWidth: "0 !important",
    },
    "& .MuiInputBase-input": {
      padding: hasFloatingLabel
        ? "4px 0.75rem 4px !important"
        : "0 0.75rem !important",
      fontSize: "0.9rem",
      color: textColor ?? "inherit",
      background: "transparent",
      "&::placeholder": {
        color: "transparent",
        opacity: 1,
      },
    },
    "& .MuiInputLabel-root": {
      fontSize: "0.875rem",
      color: labelColor,
      // posição idle: centralizado verticalmente no wrapper
      transform: "translate(12px, 11px) scale(1)",
      pointerEvents: "none",
      lineHeight: 1,
      "&.MuiInputLabel-shrink": {
        // sobe para cima da borda: translateY negativo relativo à altura do label
        transform: "translate(12px, -9px) scale(0.78)",
        color: labelColor,
        // fundo para "cortar" a borda atrás do label
        backgroundColor: bgColor,
        paddingInline: "4px",
        borderRadius: "2px",
      },
      "&.Mui-focused": {
        color: labelFocusedColor,
      },
    },
    "& .MuiInputAdornment-root": {
      marginRight: "0.5rem",
      flexShrink: 0,
      alignSelf: "center",
      "& .MuiButtonBase-root": {
        padding: "6px",
        color: textColor ?? "#666",
        "&:hover": { background: "transparent", opacity: 0.75 },
      },
    },
    "& .MuiAutocomplete-endAdornment": {
      position: "relative",
      right: "unset",
      flexShrink: 0,
      top: 0,
      WebkitTransform: "none",
      transform: "none",
      display: "flex",
      alignItems: "center",
      alignSelf: "center",
      paddingRight: "0.25rem",
      "& .MuiSvgIcon-root": {
        color: textColor ?? "#666",
        fontSize: "1.1rem",
      },
    },
    "& fieldset": { border: "none !important" },
    ...sx,
  };

  const resolvedGetOptionLabel =
    getOptionLabel ??
    ((option: TOption | string) => {
      if (typeof option === "string") return option;
      return option.label ?? "";
    });

  const resolvedIsOptionEqualToValue =
    isOptionEqualToValue ?? ((a: TOption, b: TOption) => a.id === b.id);

  const mergeInputRef = (node: HTMLInputElement | null) => {
    internalInputRef.current = node;
    if (typeof externalInputRef === "function") {
      externalInputRef(node);
    } else if (externalInputRef && typeof externalInputRef === "object") {
      (
        externalInputRef as React.MutableRefObject<HTMLInputElement | null>
      ).current = node;
    }
  };

  const renderInput = (params: object, isLoading: boolean) => (
    <TextField
      {...(params as object)}
      label={placeholder}
      size={size}
      sx={muiSx}
      inputRef={mergeInputRef}
      onKeyDown={onKeyDown}
      slotProps={{
        input: {
          ...(params as { InputProps?: object }).InputProps,
          endAdornment: (
            <>
              {isLoading ? (
                <CircularProgress
                  size={16}
                  sx={{ color: textColor ?? "#999", mr: 0.5, flexShrink: 0 }}
                />
              ) : null}
              {
                (params as { InputProps?: { endAdornment?: React.ReactNode } })
                  .InputProps?.endAdornment
              }
            </>
          ),
        },
      }}
    />
  );

  const autocompleteSharedProps = {
    sx: { width: "100%" },
    options,
    freeSolo,
    disabled,
    loading,
    open,
    onOpen,
    onClose,
    loadingText,
    noOptionsText,
    filterOptions: filterOptions
      ? (opts: TOption[], state: { inputValue: string }) =>
          filterOptions(opts, state.inputValue)
      : undefined,
    getOptionLabel: resolvedGetOptionLabel as (
      option: TOption | string,
    ) => string,
    isOptionEqualToValue: resolvedIsOptionEqualToValue,
    inputValue,
    onInputChange: (_: unknown, val: string) => onInputChange?.(val),
    renderOption: renderOption as
      | ((
          props: React.HTMLAttributes<HTMLLIElement>,
          option: TOption | string,
        ) => React.ReactNode)
      | undefined,
    slotProps: {
      listbox: { className: clsx(styles.listbox, listboxClassName) },
    },
  };

  return (
    <div
      className={clsx(
        styles.container,
        theme && styles[`theme-${theme}`],
        disabled && styles.disabled,
      )}
      style={maxWidth ? { maxWidth } : undefined}
    >
      {showTitle && title && (
        <label className={clsx(styles.title, styles[titleColor])}>
          {title}
        </label>
      )}

      <div
        className={clsx(
          styles.inputWrapper,
          variant === "flat" && styles["variant-flat"],
        )}
        style={{ backgroundColor: bgColor }}
      >
        {controlled === true ? (
          <Controller
            control={
              (
                props as {
                  control: Parameters<typeof Controller>[0]["control"];
                }
              ).control
            }
            name={
              (props as { name: Parameters<typeof Controller>[0]["name"] }).name
            }
            render={({ field }) => (
              <Autocomplete<TOption, false, false, typeof freeSolo>
                {...autocompleteSharedProps}
                value={(field.value as TOption) ?? null}
                onChange={(_: unknown, val: TOption | string | null) => {
                  field.onChange(val);
                }}
                onBlur={field.onBlur}
                renderInput={(params) => renderInput(params, loading)}
              />
            )}
          />
        ) : (
          <Autocomplete<TOption, false, false, typeof freeSolo>
            {...autocompleteSharedProps}
            value={(props as { value?: TOption | null }).value ?? null}
            onChange={(_: unknown, val: TOption | string | null) => {
              (props as { onChange?: (v: TOption | null) => void }).onChange?.(
                typeof val === "string" ? null : val,
              );
            }}
            renderInput={(params) => renderInput(params, loading)}
          />
        )}
      </div>

      {errorMessage && (
        <span className={clsx(styles.errorMessage, styles[errorMessageColor])}>
          {errorMessage}
        </span>
      )}
    </div>
  );
}

export default MuiAutoCompleteInput;
