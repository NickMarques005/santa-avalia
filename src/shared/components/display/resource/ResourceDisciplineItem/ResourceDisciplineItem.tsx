import React from "react";
import { DisciplineItem } from "@/shared/types/features/discipline/discipline.types";
import styles from "../ResourceItem.module.scss";
import { FaBook } from "react-icons/fa6";
interface ResourceDisciplineItemProps {
  discipline: DisciplineItem;
  onClick?: () => void;
}
const ResourceDisciplineItem: React.FC<ResourceDisciplineItemProps> = ({
  discipline,
  onClick
}) => {
  return <div className={styles.resourceItem} onClick={onClick}>
            <div className={styles.iconContainer} style={{
      backgroundColor: "#fdfdfd"
    }}>
                <FaBook size={16} color="#999" />
            </div>
            <div className={styles.itemInfo}>
                <div className={styles.itemName}>{discipline.name}</div>
            </div>
        </div>;
};
export default ResourceDisciplineItem;