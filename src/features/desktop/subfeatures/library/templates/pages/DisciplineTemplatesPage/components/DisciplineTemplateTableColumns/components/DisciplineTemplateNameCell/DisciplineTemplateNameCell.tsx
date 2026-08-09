import React from "react";
import { FaGraduationCap } from "react-icons/fa6";
import TemplateBadge from "@/features/templates/components/TemplateBadge";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import styles from "./DisciplineTemplateNameCell.module.scss";

interface DisciplineTemplateNameCellProps {
  discipline: TemplateDiscipline;
}

const DisciplineTemplateNameCell: React.FC<DisciplineTemplateNameCellProps> = ({
  discipline,
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.avatarWrap}>
        {discipline.avatarUrl ? (
          <img src={discipline.avatarUrl} alt="" className={styles.avatarImg} />
        ) : (
          <div className={styles.avatarFallback}>
            <FaGraduationCap size={16} />
          </div>
        )}
        <TemplateBadge size="xs" variant="solid" className={styles.customBadge}/>
      </div>

      <div className={styles.info}>
        <span className={styles.name} title={discipline.name}>
          {discipline.name}
        </span>
        {discipline.description && (
          <span className={styles.description} title={discipline.description}>
            {discipline.description}
          </span>
        )}
      </div>
    </div>
  );
};

export default DisciplineTemplateNameCell;