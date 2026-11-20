import { forwardRef, useRef, useState } from "react";
import { BaseInputFieldProps } from "./types";
import styles from "./BaseInputField.module.scss";
import clsx from "clsx";

const BaseInputField = forwardRef<HTMLInputElement, BaseInputFieldProps>(
  (
    {
      id,
      type = "text",
      placeholder,
      value,
      onChange,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      iconSize = 20,
      iconColor = "currentColor",
      disabled = false,
      onLeftIconPress,
      onRightIconPress,
      onBlur,
      fontSize = "md",
      inputClassName,
      ...rest
    },
    ref,
  ) => {
    // O texto digitado fica num espelho local e o <input> nunca recebe um valor "atrasado" do pai. Quando o pai atualiza o
    // valor um instante depois do evento (estado assíncrono, store, form), o React restaurava o valor antigo e depois
    // aplicava o novo: o cursor ia para o fim e o histórico do Ctrl+Z era perdido. Mudanças vindas do pai (máscara,
    // reset, valor carregado) continuam valendo. Sem `value` o campo segue não controlado.
    const isControlled = value !== undefined;
    const [typedValue, setTypedValue] = useState(value);
    const lastPropValue = useRef(value);
    const latest = useRef({ value, typedValue });
    latest.current = { value, typedValue };

    if (isControlled && value !== lastPropValue.current) {
      lastPropValue.current = value;
      if (value !== typedValue) setTypedValue(value);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        onChange?.(e);
        return;
      }
      setTypedValue(e.target.value);
      onChange?.(e);
      // O pai rejeitou o texto (não atualizou `value` num instante)? Volta para o valor dele. A folga cobre pais que
      // atualizam um pouco depois do evento (efeito, store, form).
      window.setTimeout(() => {
        const { value: parentValue, typedValue: current } = latest.current;
        if (parentValue !== undefined && String(parentValue) !== String(current)) setTypedValue(parentValue);
      }, 30);
    };

    // Enter vai para o próximo campo de texto do form (ou do painel/dialog); no último, sai do foco.
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
      e.preventDefault();
      const input = e.currentTarget;
      const scope = input.closest("form") ?? input.closest('[role="dialog"]');
      const fields = scope
        ? Array.from(
            scope.querySelectorAll<HTMLElement>(
              'input:not([disabled]):not([readonly]):not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="button"]):not([type="submit"]):not([type="file"]):not([type="range"]), select:not([disabled]), textarea:not([disabled]):not([readonly])',
            ),
          )
        : [];
      const next = fields[fields.indexOf(input) + 1];
      if (next) next.focus();
      else input.blur();
    };

    return (
      <div
        className={clsx(styles.container, {
          [styles.disabled]: disabled,
        })}
      >
        {LeftIcon && (
          <div
            className={clsx(styles.iconContainer, {
              [styles.pressable]: !!onLeftIconPress,
            })}
            onClick={onLeftIconPress}
          >
            <LeftIcon size={iconSize} color={iconColor} />
            <div className={styles.divider} />
          </div>
        )}

        <div className={styles.inputContainer}>
          <input
            ref={ref}
            id={id}
            type={type}
            placeholder={placeholder}
            value={isControlled ? typedValue : undefined}
            onChange={handleChange}
            onBlur={onBlur}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className={clsx(
              styles.input,
              styles[`fontSize-${fontSize}`],
              inputClassName,
            )}
            {...rest}
          />
        </div>

        {RightIcon && (
          <div
            className={clsx(styles.iconContainer, {
              [styles.pressable]: !!onRightIconPress,
            })}
            onClick={onRightIconPress}
          >
            <RightIcon size={iconSize} color={iconColor} />
          </div>
        )}
      </div>
    );
  },
);

BaseInputField.displayName = "BaseInputField";

export default BaseInputField;
