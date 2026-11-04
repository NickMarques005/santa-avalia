import React, { useState, useEffect } from "react";
import clsx from "clsx";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { TextValidationConfig } from "@/features/form/types/form-question-config.types";
import styles from "./ValidationFeature.module.scss";
import { ValidationFeatureProps } from "./types";
import { textValidationCategoryOptions, textValidationOperatorOptions, lengthValidationOperatorOptions, regexValidationOperatorOptions } from "@/features/form-builder/constants/featureValidationSelectDropdown.options";
import { LuShieldCheck } from "react-icons/lu";
import issueStyles from "../AnswerValidationFeature/AnswerValidationFeature.module.scss";
import { getValidationConfigIssues } from "@/shared/lib/validation/question-config-issues";

const ValidationFeature: React.FC<ValidationFeatureProps> = ({
  validation = {
    category: "text",
    textOperator: "contains"
  },
  onValidationChange,
  themeColor = "blue",
  className
}) => {
  const [localValidation, setLocalValidation] = useState<TextValidationConfig>(validation);

  // Sincroniza com props quando mudam externamente
  useEffect(() => {
    try {
      setLocalValidation(prev => {
        const same = JSON.stringify(prev) === JSON.stringify(validation);
        return same ? prev : validation;
      });
    } catch {
      setLocalValidation(validation);
    }
  }, [validation]);
  const handleCategoryChange = (category: TextValidationConfig["category"]) => {
    const defaultConfigs: Record<TextValidationConfig["category"], TextValidationConfig> = {
      text: {
        category: "text",
        textOperator: "contains"
      },
      length: {
        category: "length",
        lengthOperator: "min_chars"
      },
      regex: {
        category: "regex",
        regexOperator: "matches"
      }
    };
    const updated = {
      ...defaultConfigs[category],
      message: localValidation.message
    };
    setLocalValidation(updated);
    onValidationChange(updated);
  };
  const handleTextOperatorChange = (textOperator: NonNullable<TextValidationConfig["textOperator"]>) => {
    const updated: TextValidationConfig = {
      ...localValidation,
      textOperator,
      ...(textOperator === "is_url" && {
        textValue: undefined
      })
    };
    setLocalValidation(updated);
    onValidationChange(updated);
  };
  const handleTextValueChange = (value: string) => {
    const updated = {
      ...localValidation,
      textValue: value || undefined
    };
    setLocalValidation(updated);
    onValidationChange(updated);
  };
  const handleLengthOperatorChange = (lengthOperator: NonNullable<TextValidationConfig["lengthOperator"]>) => {
    const updated = {
      ...localValidation,
      lengthOperator
    };
    setLocalValidation(updated);
    onValidationChange(updated);
  };
  const handleLengthValueChange = (value: string) => {
    const num = value ? parseInt(value, 10) : undefined;
    const updated = {
      ...localValidation,
      lengthValue: num
    };
    setLocalValidation(updated);
    onValidationChange(updated);
  };
  const handleRegexOperatorChange = (regexOperator: NonNullable<TextValidationConfig["regexOperator"]>) => {
    const updated = {
      ...localValidation,
      regexOperator
    };
    setLocalValidation(updated);
    onValidationChange(updated);
  };
  const handleRegexPatternChange = (value: string) => {
    const updated = {
      ...localValidation,
      regexPattern: value || undefined
    };
    setLocalValidation(updated);
    onValidationChange(updated);
  };
  const handleMessageChange = (value: string) => {
    const updated = {
      ...localValidation,
      message: value || undefined
    };
    setLocalValidation(updated);
    onValidationChange(updated);
  };
  const issues = getValidationConfigIssues({
    questionType: "short_text",
    validation: localValidation
  });
  const showTextOperator = localValidation.category === "text";
  const showTextValue = showTextOperator && localValidation.textOperator !== "is_url";
  const showLengthFields = localValidation.category === "length";
  const showRegexFields = localValidation.category === "regex";
  return <div className={clsx(styles.validationContainer, `theme-${themeColor}`, className)}>
      <div className={styles.header}>
        <LuShieldCheck size={16} color="#6b7280" />
        <span className={styles.title}>Validação da Resposta</span>
      </div>

      <div className={styles.content}>
        <div className={styles.categoryRow}>
          <div className={styles.field}>
            <label className={styles.label}>Categoria de validação</label>
            <SelectDropdown options={textValidationCategoryOptions} selected={localValidation.category} onChange={handleCategoryChange} placeholder="Selecione a categoria" variant="red" context="default" dropdownMaxWidth={280} dropdownClassName={`theme-${themeColor}`} dropdownOptionActiveClassName="theme-dropdown-option-active" />
          </div>

          {showTextOperator && <div className={styles.field}>
              <label className={styles.label}>Tipo de validação</label>
              <SelectDropdown options={textValidationOperatorOptions} selected={localValidation.textOperator!} onChange={handleTextOperatorChange} placeholder="Selecione o tipo" variant="red" context="default" dropdownMaxWidth={280} dropdownClassName={`theme-${themeColor}`} dropdownOptionActiveClassName="theme-dropdown-option-active" />
            </div>}

          {showLengthFields && <div className={styles.field}>
              <label className={styles.label}>Tipo de validação</label>
              <SelectDropdown options={lengthValidationOperatorOptions} selected={localValidation.lengthOperator!} onChange={handleLengthOperatorChange} placeholder="Selecione o tipo" variant="red" context="default" dropdownMaxWidth={280} dropdownClassName={`theme-${themeColor}`} dropdownOptionActiveClassName="theme-dropdown-option-active" />
            </div>}

          {showRegexFields && <div className={styles.field}>
              <label className={styles.label}>Tipo de validação</label>
              <SelectDropdown options={regexValidationOperatorOptions} selected={localValidation.regexOperator!} onChange={handleRegexOperatorChange} placeholder="Selecione o tipo" variant="red" context="default" dropdownMaxWidth={280} dropdownClassName={`theme-${themeColor}`} dropdownOptionActiveClassName="theme-dropdown-option-active" />
            </div>}
        </div>

        <div className={styles.inputRow}>
          {showTextValue && <div className={styles.field}>
              <label className={styles.label}>Texto</label>
              <input type="text" value={localValidation.textValue ?? ""} onChange={e => handleTextValueChange(e.target.value)} placeholder="Digite o texto a validar" className={clsx(styles.input, "theme-input-focus")} />
            </div>}

          {showLengthFields && <div className={styles.field}>
              <label className={styles.label}>Número de caracteres</label>
              <input type="number" min="0" value={localValidation.lengthValue ?? ""} onChange={e => handleLengthValueChange(e.target.value)} placeholder="Ex: 100" className={clsx(styles.input, "theme-input-focus")} />
            </div>}

          {showRegexFields && <div className={styles.field}>
              <label className={styles.label}>Padrão</label>
              <input type="text" value={localValidation.regexPattern ?? ""} onChange={e => handleRegexPatternChange(e.target.value)} placeholder="Ex: ^[A-Z]{3}-\d{4}$" className={clsx(styles.input, "theme-input-focus")} />
            </div>}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Texto de erro personalizado</label>
          <input type="text" value={localValidation.message ?? ""} onChange={e => handleMessageChange(e.target.value)} placeholder="Mensagem exibida quando a validação falhar" className={clsx(styles.input, styles.inputLabelValidation, "theme-input-focus")} />
        </div>

        {issues.length > 0 && <ul className={issueStyles.issues} role="alert">
            {issues.map(issue => <li key={issue}>{issue}</li>)}
          </ul>}
      </div>
    </div>;
};
export default ValidationFeature;