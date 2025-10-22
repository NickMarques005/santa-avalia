import React from "react";
import clsx from "clsx";
import styles from "./DisciplinePillsList.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { DisciplinePillsListProps } from "./types";
import NameWithTooltip from "./components/NameTooltip";

const DisciplinePillsList: React.FC<DisciplinePillsListProps> = ({
  disciplines,
  className,
  onRemove,
}) => {
  return (
    <div className={clsx(styles.listWrapper, className)} role="list">
      {disciplines.map((discipline) => (
        <div
          className={styles.pill}
          key={discipline.id}
          role="listitem"
        >
          <div className={styles.left}>
            <div className={styles.icon}>
              <BaseIcon name="FaGraduationCap" size={16} color="#fff" />
            </div>
            <div className={styles.textWrapper}>
              <NameWithTooltip text={discipline.name} />
              {discipline.description && <div className={styles.desc}>{discipline.description}</div>}
            </div>
          </div>

          <div className={styles.meta}>
            <button
              type="button"
              className={styles.removeBtn}
              onClick={() => onRemove?.(discipline)}
              aria-label={`Remover ${discipline.name}`}
            >
              <BaseIcon name="IoMdClose" size={16} color="#666" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(DisciplinePillsList);