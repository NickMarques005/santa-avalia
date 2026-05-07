import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./ResponseDropdownField.module.scss";
import { ResponseDropdownFieldProps } from "./types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";

const ResponseDropdownField: React.FC<ResponseDropdownFieldProps> = ({
  config,
  value,
  onChange,
  readOnly = false,
  showValidation = false,
  validationError,
  className,
  themeColor = "blue",
}) => {
  const selectedValue = value as string | undefined;

  // Converte opções do config para formato do SelectDropdown
  const dropdownOptions = useMemo(() => {
    if (!config.options || config.options.length === 0) {
      return [];
    }

    return config.options.map((option) => ({
      value: option.id,
      label: option.label,
    }));
  }, [config.options]);

  const handleChange = (newValue: string) => {
    if (readOnly) return;
    onChange?.(newValue);
  };

  // Se não tem opções, mostra mensagem
  if (dropdownOptions.length === 0) {
    return (
      <div className={clsx(styles.fieldWrapper, className)}>
        <div className={styles.emptyState}>
          <span>Sem opções disponíveis</span>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
      <SelectDropdown
        options={dropdownOptions}
        selected={selectedValue || ""}
        onChange={handleChange}
        placeholder={config.placeholder || "Selecione uma opção"}
        variant="none"
        disabled={readOnly}
        containerClassName={clsx(
          styles.dropdownContainer,
          showValidation && validationError && styles.invalid,
          readOnly && styles.readOnly,
        )}
        dropdownClassName={clsx(
          styles.dropdown,
          themeColor && `theme-${themeColor}`,
        )}
        dropdownOptionActiveClassName="theme-dropdown-option-active"
        toggleDropdownStyle={{
          minWidth: "200px",
          maxWidth: "400px",
        }}
        dropdownMaxWidth={400}
      />
    </div>
  );
};

export default ResponseDropdownField;
