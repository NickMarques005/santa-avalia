import React from "react";
import styles from "./AddProjectCard.module.scss";
import { AddProjectCardProps } from "./types";
import { LuFolderPlus } from "react-icons/lu";

const AddProjectCard: React.FC<AddProjectCardProps> = ({ onAdd }) => {
  return (
    <button className={styles.addCard} onClick={onAdd} type="button">
      <div className={styles.addInner}>
        <LuFolderPlus size={24} color={"rgba(200, 99, 99, 1)"} />
      </div>
    </button>
  );
};

export default AddProjectCard;
