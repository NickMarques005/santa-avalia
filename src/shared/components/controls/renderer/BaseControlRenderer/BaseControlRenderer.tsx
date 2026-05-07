import React from "react";
import ToggleControl from "../ToggleControl/ToggleControl";
import NumberControl from "../NumberControl/NumberControl";
import CheckboxControl from "../CheckboxControl/CheckboxControl";
import ActionsControl from "../ActionsControl/ActionsControl";
import StatsControl from "../StatsControl/StatsControl";
import ValidationControl from "../ValidationControl/ValidationControl";
import { BaseControlRendererProps } from "./types";
import {
  ToggleControl as ToggleControlType,
  NumberControl as NumberControlType,
  CheckboxControl as CheckboxControlType,
  ActionsControl as ActionsControlType,
  ValidationControl as ValidationControlType,
} from "@/shared/types/ui/control.types";

const BaseControlRenderer: React.FC<BaseControlRendererProps> = ({
  control,
  value,
  onChange,
  onAction,
  className,
}) => {
  switch (control.controlType) {
    case "toggle": {
      const toggleControl = control as ToggleControlType;
      return (
        <ToggleControl
          label={toggleControl.label}
          description={toggleControl.description}
          checked={value?.checked ?? false}
          onChange={(checked) => onChange?.({ checked })}
          gradient={value?.gradient}
          useGradient={toggleControl.useGradient}
          className={className}
        />
      );
    }

    case "number": {
      const numberControl = control as NumberControlType;
      return (
        <NumberControl
          id={numberControl.id}
          label={numberControl.label}
          value={value?.value ?? 0}
          onChange={(val) => onChange?.({ value: val })}
          onBlur={value?.onBlur}
          min={numberControl.validation?.min}
          max={numberControl.validation?.max}
          step={numberControl.validation?.step}
          helpText={numberControl.helpText}
          placeholder={numberControl.placeholder}
          className={className}
          themeClassName={numberControl.themeClassName}
        />
      );
    }

    case "checkbox": {
      const checkboxControl = control as CheckboxControlType;
      return (
        <CheckboxControl
          checked={value?.checked ?? false}
          onChange={() => onChange?.({ checked: !value?.checked })}
          label={checkboxControl.label}
          helpText={checkboxControl.helpText}
          checkboxColor={value?.checkboxColor || checkboxControl.checkboxColor}
          className={className}
          themeClassName={checkboxControl.themeClassName}
          selectedThemeClassName={checkboxControl.selectedThemeClassName}
        />
      );
    }

    case "actions": {
      const actionsControl = control as ActionsControlType;
      return (
        <ActionsControl
          actions={actionsControl.actions}
          onAction={(actionKey) => onAction?.(actionKey)}
          className={className}
          themeClassName={actionsControl.themeClassName}
        />
      );
    }

    case "stats": {
      return <StatsControl stats={value?.stats ?? []} className={className} />;
    }

    case "validation": {
      const validationControl = control as ValidationControlType;
      return (
        <ValidationControl
          errors={value?.errors ?? []}
          warnings={value?.warnings ?? []}
          showErrors={validationControl.showErrors}
          showWarnings={validationControl.showWarnings}
          className={className}
        />
      );
    }

    default:
      return null;
  }
};

export default BaseControlRenderer;
