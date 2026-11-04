import React, { useState } from "react";
import BuilderChoiceOption from "../BuilderChoiceOption";
import { ChoiceLeadingType } from "../BuilderChoiceOption/types";
import { OTHER_DEFAULT_LABEL } from "@/features/form/constants/otherOption.constants";
import { QuestionOptionsConfig } from "@/features/form/types/form-question-config.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

/** Liga/desliga o "Outro"; desligar descarta também o rótulo e o peso dele. */
export const setAllowOther = (
  config: QuestionOptionsConfig | undefined,
  allow: boolean,
): QuestionOptionsConfig => (allow ? { ...config, allowOther: true } : {});

interface BuilderOtherOptionProps {
  optionsConfig: QuestionOptionsConfig;
  onOptionsConfigChange: (optionsConfig: QuestionOptionsConfig) => void;
  leadingType: ChoiceLeadingType;
  index?: number;
  themeColor?: FormThemeColor;
}

/** Linha fixa (sempre a última, fora do drag) da opção "Outro" no builder. */
const BuilderOtherOption: React.FC<BuilderOtherOptionProps> = ({
  optionsConfig,
  onOptionsConfigChange,
  leadingType,
  index,
  themeColor,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <BuilderChoiceOption
      id="other-option"
      label={optionsConfig.otherLabel || OTHER_DEFAULT_LABEL}
      index={index}
      leadingType={leadingType}
      isEditing={isEditing}
      onStartEdit={() => setIsEditing(true)}
      onSaveEdit={(label) => {
        const { otherLabel: _previous, ...rest } = optionsConfig;
        const next = label.trim();
        onOptionsConfigChange(
          next && next !== OTHER_DEFAULT_LABEL ? { ...rest, otherLabel: next } : rest,
        );
        setIsEditing(false);
      }}
      onCancelEdit={() => setIsEditing(false)}
      onRemove={() => onOptionsConfigChange(setAllowOther(optionsConfig, false))}
      showImageButton={false}
      showRemoveButton
      themeColor={themeColor}
    />
  );
};

export default BuilderOtherOption;
