import React from "react";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import styles from "./ConfirmationFloatingPanel.module.scss";

export interface ConfirmationValidationInputProps {
  value: string;
  onChange: (value: string) => void;
  expectedValue: string;
  title?: string;
  placeholder?: string;
  errorMessage?: string;
  disabled?: boolean;
}

const ConfirmationValidationInput: React.FC<ConfirmationValidationInputProps> = ({
  value,
  onChange,
  expectedValue,
  title = "Digite o valor para confirmar",
  placeholder,
  errorMessage,
  disabled = false,
}) => {
  const touched = value.length > 0;
  // Só mostra erro depois que o usuário digitou algo — evita abrir o painel
  // já com o campo marcado como inválido.
  const showError = touched && value.trim() !== expectedValue.trim();

  return (
    <div className={styles.validationBlock}>
      <FormInputField
        id="confirmation-validation-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? expectedValue}
        showTitle
        title={title}
        errorMessage={
          showError
            ? (errorMessage ?? "O valor digitado não corresponde ao esperado.")
            : undefined
        }
        disabled={disabled}
        autoFocus
        autoComplete="off"
      />
    </div>
  );
};

export default ConfirmationValidationInput;
