import React from "react";
import clsx from "clsx";
import { LuShieldCheck } from "react-icons/lu";
import baseStyles from "../ValidationFeature/ValidationFeature.module.scss";
import styles from "./AnswerValidationFeature.module.scss";
import { AnswerValidationFeatureProps } from "./types";
import { getValidationConfigIssues, type ConfigIssueValidationRule } from "@/shared/lib/validation/question-config-issues";

const toNumber = (value: string): number | undefined =>
  value === "" ? undefined : Number(value);

// Regras de resposta dos tipos sem editor próprio: e-mail, checkboxes, data, horário e grids. O motor que as aplica
// ao responder está em shared/lib/validation/question-answer-validation.ts.
const AnswerValidationFeature: React.FC<AnswerValidationFeatureProps> = ({
  question,
  onValidationChange,
  themeColor = "blue",
  className,
}) => {
  const validation: ConfigIssueValidationRule = question.validation ?? {};
  const issues = getValidationConfigIssues(question);

  const patch = (changes: ConfigIssueValidationRule) =>
    onValidationChange({ ...validation, ...changes });

  const rangeInput = (
    label: string,
    type: "number" | "date" | "time",
    key: keyof ConfigIssueValidationRule,
    extra: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div className={baseStyles.field}>
      <label className={baseStyles.label}>{label}</label>
      <input
        type={type}
        value={String(validation[key] ?? "")}
        onChange={(e) =>
          patch({
            [key]:
              type === "number"
                ? toNumber(e.target.value)
                : e.target.value || undefined,
          })
        }
        className={clsx(baseStyles.input, "theme-input-focus")}
        {...extra}
      />
    </div>
  );

  let fields: React.ReactNode = null;
  switch (question.questionType) {
    case "email":
      fields = (
        <div className={baseStyles.field}>
          <label className={baseStyles.label}>
            Expressão regular (opcional)
          </label>
          <input
            type="text"
            value={validation.customRegex ?? ""}
            onChange={(e) =>
              patch({ customRegex: e.target.value || undefined })
            }
            placeholder="Ex: .+@escola\.edu\.br"
            className={clsx(baseStyles.input, "theme-input-focus")}
          />
          <p className={styles.hint}>
            O e-mail precisa ter formato válido e, se informada, corresponder
            por inteiro a esta expressão.
          </p>
        </div>
      );
      break;
    case "checkboxes":
      fields = (
        <div className={baseStyles.rangeFields}>
          {rangeInput("Mínimo de seleções", "number", "minSelections", {
            min: 0,
            placeholder: "Ex: 1",
          })}
          {rangeInput("Máximo de seleções", "number", "maxSelections", {
            min: 1,
            placeholder: "Ex: 3",
          })}
        </div>
      );
      break;
    case "date":
      fields = (
        <div className={baseStyles.rangeFields}>
          {rangeInput("Data mínima", "date", "minDate")}
          {rangeInput("Data máxima", "date", "maxDate")}
        </div>
      );
      break;
    case "time":
      fields = (
        <div className={baseStyles.rangeFields}>
          {rangeInput("Horário mínimo", "time", "minTime")}
          {rangeInput("Horário máximo", "time", "maxTime")}
        </div>
      );
      break;
    case "multiple_choice_grid":
    case "checkbox_grid":
      fields = (
        <label className={styles.checkRow}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={!!validation.requireAllRows}
            onChange={(e) => patch({ requireAllRows: e.target.checked })}
          />
          Exigir uma resposta em todas as linhas
        </label>
      );
      break;
    default:
      return null;
  }

  return (
    <div
      className={clsx(
        baseStyles.validationContainer,
        `theme-${themeColor}`,
        className,
      )}
    >
      <div className={baseStyles.header}>
        <LuShieldCheck size={16} color="#6b7280" />
        <span className={baseStyles.title}>Validação da Resposta</span>
      </div>

      <div className={baseStyles.content}>
        {fields}
        <div className={baseStyles.field}>
          <label className={baseStyles.label}>
            Texto de erro personalizado
          </label>
          <input
            type="text"
            value={validation.message ?? ""}
            onChange={(e) => patch({ message: e.target.value || undefined })}
            placeholder="Mensagem exibida quando a validação falhar"
            className={clsx(
              baseStyles.input,
              baseStyles.inputLabelValidation,
              "theme-input-focus",
            )}
          />
        </div>
        {issues.length > 0 && (
          <ul className={styles.issues} role="alert">
            {issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AnswerValidationFeature;
