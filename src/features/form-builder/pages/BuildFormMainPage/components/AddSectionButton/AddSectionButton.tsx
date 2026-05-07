import React from "react";
import clsx from "clsx";
import styles from "./AddSectionButton.module.scss";
import { AddSectionButtonProps } from "./types";
import { FaPlus } from "react-icons/fa6";

const AddSectionButton: React.FC<AddSectionButtonProps> = ({
  onClick,
  className,
}) => {
  return (
    <button
      type="button"
      className={clsx(styles.addSectionBtn, "theme-add-section-btn", className)}
      onClick={onClick}
    >
      <FaPlus color="currentColor" />
      Adicionar Seção
    </button>
  );
};

export default AddSectionButton;
