import clsx from "clsx";
import styles from "./BuilderConfigDropdown.module.scss";
import { BuilderConfigDropdownProps } from "./types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";

const BuilderConfigDropdown = <T extends string = string>({
  label,
  labelIcon: LabelIcon,
  options,
  value,
  onChange,
  placeholder = "Selecione...",
  dropdownMaxWidth = 300,
  toggleMinWidth = 120,
  containerClassName,
  dropdownClassName,
  themeColor,
}: BuilderConfigDropdownProps<T>) => {
  return (
    <div className={clsx(styles.configDropdownContainer, containerClassName)}>
      <label className={styles.configLabel}>
        {LabelIcon && <LabelIcon size={16} color="#666" />}
        <span>{label}</span>
      </label>

      <SelectDropdown<T>
        options={options}
        selected={value}
        onChange={onChange}
        placeholder={placeholder}
        dropdownMaxWidth={dropdownMaxWidth}
        variant="none"
        containerDropdownStyle={{
          flex: 1,
          maxWidth: "250px",
        }}
        toggleDropdownStyle={{
          minWidth: toggleMinWidth,
        }}
        dropdownClassName={clsx(
          dropdownClassName,
          themeColor && `theme-${themeColor}`,
        )}
        dropdownOptionActiveClassName="theme-dropdown-option-active"
      />
    </div>
  );
};

export default BuilderConfigDropdown;
