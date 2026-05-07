import React from "react";
import BuilderChoiceOption from "../BuilderChoiceOption";
import styles from "./SortableChoiceOption.module.scss";
import { SortableChoiceOptionProps } from "./types";
import SortableItemWrapper from "@/shared/components/utility/drag/SortableItemWrapper";

const SortableChoiceOption: React.FC<SortableChoiceOptionProps> = ({
  sortableId,
  optionType = "choice", // Valor padrão para optionType
  ...choiceOptionProps
}) => {
  return (
    <SortableItemWrapper
      id={sortableId}
      dragHandlePosition="left"
      className={styles.sortableOptionWrapper}
      disabled={choiceOptionProps.disabled}
    >
      <BuilderChoiceOption {...choiceOptionProps} optionType={optionType} />
    </SortableItemWrapper>
  );
};

export default SortableChoiceOption;
