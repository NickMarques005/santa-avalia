// sections/PercentageControl.tsx
import React from "react";
import clsx from "clsx";
import styles from "./ScoringPercentageControl.module.scss";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { ScoringPercentageControlProps } from "./types";

const ScoringPercentageControl: React.FC<ScoringPercentageControlProps> = ({
  questionId,
  currentPercentage,
  onPercentageChange,
  className,
}) => {
  return (
    <div className={clsx(styles.percentageControl, className)}>
      <label className={styles.inputLabel}>Percentual dentro da seção</label>
      <FormInputField
        id={`question-weight-${questionId}`}
        type="number"
        value={currentPercentage}
        onChange={onPercentageChange}
        min={0}
        max={100}
        step={0.1}
        variant="default"
        theme="form"
        maxWidth="180px"
        wrapperClassName="theme-input-focus"
      />
    </div>
  );
};

export default ScoringPercentageControl;
