import React from "react";
import styles from "./MobileDisciplineTemplateListCard.module.scss";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { MobileDisciplineTemplateListCardProps } from "./types";
import { IoLibraryOutline } from "react-icons/io5";

const MobileDisciplineTemplateListCard: React.FC<
  MobileDisciplineTemplateListCardProps
> = ({ disciplineTemplate }) => {
  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <div className={styles.preview}>
          <IoLibraryOutline size={20} color="#fff" />
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.title}>{disciplineTemplate.name}</div>
        <div className={styles.meta}>
          <span className={styles.desc}>
            {disciplineTemplate.description || "Sem descrição"}
          </span>
          <span className={styles.date}>
            {disciplineTemplate.updatedAt
              ? formatRelativeTimeFromNow(disciplineTemplate.updatedAt)
              : ""}
          </span>
        </div>
      </div>
    </div>
  );
};
export default MobileDisciplineTemplateListCard;
