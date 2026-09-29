import clsx from "clsx";
import ChoiceButton from "@/shared/components/controls/toggle/button/ChoiceButton";
import styles from "./ChoiceButtonList.module.scss";
import { ChoiceButtonListProps } from "./types";

// Lista vertical de ChoiceButton, single-select — mesma API (options/value/
// onChange) do ToggleGroup, só que empilhada em vez de segmentada
// horizontalmente. Ver ChoiceButton pro racional completo.
function ChoiceButtonList<T extends string | number | boolean>({
  options,
  value,
  onChange,
  disabled = false,
  ariaLabel,
  className,
}: ChoiceButtonListProps<T>) {
  return (
    <div className={clsx(styles.list, className)} role="radiogroup" aria-label={ariaLabel}>
      {options.map((option) => (
        <ChoiceButton
          key={String(option.value)}
          label={option.label}
          icon={option.icon}
          active={value === option.value}
          onClick={() => onChange(option.value)}
          disabled={disabled}
          ariaLabel={option.ariaLabel || option.label}
        />
      ))}
    </div>
  );
}

export default ChoiceButtonList;
