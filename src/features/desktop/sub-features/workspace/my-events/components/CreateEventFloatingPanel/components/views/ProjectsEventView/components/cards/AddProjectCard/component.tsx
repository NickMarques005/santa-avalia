import React from "react";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./AddProjectCard.module.scss";
import { AddProjectCardProps } from "./types";

const AddProjectCard: React.FC<AddProjectCardProps> = ({ onAdd }) => {
    return (
        <button className={styles.addCard} onClick={onAdd} type="button">
            <div className={styles.addInner}>
                <BaseIcon name={"FaPlus"} size={24} color={"rgba(200, 99, 99, 1)"} />
            </div>
        </button>
    );
};

export default AddProjectCard;