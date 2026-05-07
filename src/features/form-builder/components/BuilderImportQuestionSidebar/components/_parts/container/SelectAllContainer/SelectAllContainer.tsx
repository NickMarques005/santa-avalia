import React from "react";
import styles from "./SelectAllContainer.module.scss";
import { SelectAllContainerProps } from "./types";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";

const SelectAllContainer: React.FC<SelectAllContainerProps> = ({
  allSelected,
  onSelectAll,
  itemsCount,
}) => {
  const handleChange = (checked: boolean) => {
    onSelectAll(checked);
  };

  return (
    <div className={styles.selectAllContainer}>
      <DefaultCheckbox
        id="select-all"
        name="Selecionar Tudo"
        checked={allSelected}
        onChange={handleChange}
        ariaLabel="Selecionar Tudo"
        className={styles.checkbox}
        color={"#ef4444"}
      />
      <span className={styles.hint}>
        {allSelected
          ? `Todos os ${itemsCount} itens selecionados`
          : `Selecionar todos`}
      </span>
    </div>
  );
};

export default SelectAllContainer;
