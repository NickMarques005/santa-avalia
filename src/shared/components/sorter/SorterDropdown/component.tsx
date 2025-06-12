import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { useSorterDropdown } from "./hooks/useSorterDropdown";
import styles from "./SorterDropdown.module.scss";
import { SorterDropdownProps } from "./types";
import clsx from "clsx";

const SorterDropdown: React.FC<SorterDropdownProps> = ({
  options,
  selected,
  onChange,
  placeholder = "Ordenar por",
}) => {
  const { open, handleOpen, selectedLabel, onOptionChange } =
    useSorterDropdown(options, selected, onChange, placeholder);

  return (
    <div className={styles.container} onClick={handleOpen}>
      <BaseIcon name="FaSort" size={18} color="#6b7280" />
      <span className={styles.label}>{selectedLabel}</span>
      <BaseIcon
        name="FaChevronDown"
        size={15}
        color="#6b7280"
        style={{
          transform: open ? "rotate(180deg)" : "rotate(0)",
          transition: "transform 0.2s ease",
        }}
      />
      {open && (
        <div className={styles.dropdown}>
          {options.map((option) => (
            <div
              key={option.value}
              className={clsx(styles.option, {
                [styles.active]: selected === option.value,
              })}
              onClick={onOptionChange(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SorterDropdown;
