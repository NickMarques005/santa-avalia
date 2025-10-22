import React from "react";
import { CompactDisciplineView } from "@/shared/types/features/discipline/discipline.types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "../ResourceItem.module.scss";

interface ResourceDisciplineItemProps {
    discipline: CompactDisciplineView;
    onClick?: () => void;
}

const ResourceDisciplineItem: React.FC<ResourceDisciplineItemProps> = ({ discipline, onClick }) => {
    return (
        <div className={styles.resourceItem} onClick={onClick}>
            <div className={styles.iconContainer} style={{ backgroundColor: "#fdfdfd" }}>
                <BaseIcon name="FaBook" size={16} color="#999" />
            </div>
            <div className={styles.itemInfo}>
                <div className={styles.itemName}>{discipline.name}</div>
            </div>
        </div>
    );
};

export default ResourceDisciplineItem;
