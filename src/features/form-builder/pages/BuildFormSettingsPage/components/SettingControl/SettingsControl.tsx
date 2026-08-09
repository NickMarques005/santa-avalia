import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { getThemeGradient } from "@/features/form-builder/constants/form.theme.map.gradient";
import styles from "./SettingsControl.module.scss";
import { SettingsControlProps } from "./types";
import clsx from "clsx";

const SettingsControl: React.FC<SettingsControlProps> = ({
  option,
  value,
  onChange,
  themeColor,
  disabled = false,
  onEditClick,
}) => {
  const gradient = getThemeGradient(themeColor);

  if (option.controlType === "toggle") {
    return (
      <MuiSwitchButton
        checked={Boolean(value)}
        onChange={(e) => onChange(e.target.checked)}
        activeGradient={gradient}
        disabled={disabled}
        size="medium"
      />
    );
  }

  if (option.controlType === "toggle-with-meta") {
    return (
      <MuiSwitchButton
        checked={Boolean(value)}
        onChange={(e) => onChange(e.target.checked)}
        activeGradient={gradient}
        disabled={disabled}
        size="medium"
      />
    );
  }

  if (option.controlType === "select") {
    const selectOptions =
      option.selectOptions?.map((opt) => ({
        value: String(opt.value),
        label: opt.label,
      })) || [];

    return (
      <SelectDropdown
        options={selectOptions}
        selected={String(value)}
        onChange={(newValue) => {
          const originalOption = option.selectOptions?.find(
            (opt) => String(opt.value) === newValue,
          );
          onChange(originalOption?.value);
        }}
        placeholder="Selecionar..."
        variant="none"
        containerClassName={styles.containerDropdownControl}
        containerDropdownStyle={{ flex: 1, maxWidth: "250px" }}
        toggleDropdownStyle={{ minWidth: "200px" }}
        dropdownClassName={clsx(themeColor && `theme-${themeColor}`)}
        dropdownOptionActiveClassName="theme-dropdown-option-active"
        disabled={disabled}
      />
    );
  }

  if (option.controlType === "number") {
    return (
      <div className={styles.numberControl}>
        <FormInputField
          id={option.id}
          type="number"
          value={value ?? option.defaultValue}
          onChange={(e) => onChange(Number(e.target.value))}
          min={option.min}
          max={option.max}
          step={option.step}
          disabled={disabled}
          variant="default"
          theme="form"
          maxWidth="120px"
          wrapperClassName={"theme-input-focus"}
        />
      </div>
    );
  }

  if (option.controlType === "text") {
    return (
      <div className={styles.textControl}>
        <FormInputField
          id={option.id}
          type="text"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={option.title}
          disabled={disabled}
          variant="default"
          theme="form"
          maxWidth="400px"
          wrapperClassName={"theme-input-focus"}
        />
      </div>
    );
  }

  if (option.controlType === "message") {
    return (
      <Button
        scheme="neutral"
        variant="ghost"
        onClick={onEditClick}
        disabled={disabled}
        size="sm"
        className="theme-secondary-btn"
      >
        Editar
      </Button>
    );
  }

  // Fallback: se não tiver controlType definido, renderiza toggle
  return (
    <MuiSwitchButton
      checked={Boolean(value)}
      onChange={(e) => onChange(e.target.checked)}
      activeGradient={gradient}
      disabled={disabled}
      size="medium"
    />
  );
};

export default SettingsControl;
