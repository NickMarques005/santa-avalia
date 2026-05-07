import React from "react";
import clsx from "clsx";
import styles from "./DisciplineTemplatePillsList.module.scss";
import { DisciplinePillsListProps } from "./types";
import EmptyDisciplineTemplateFallback from "../EmptyDisciplineTemplateFallback";
import { TbSchool } from "react-icons/tb";
const DisciplineTemplatePillsList: React.FC<DisciplinePillsListProps> = ({
  disciplineTemplates,
  className,
  onClick,
  selectedId,
  maxVisible = null,
}) => {
  const visible =
    maxVisible && disciplineTemplates.length > maxVisible
      ? disciplineTemplates.slice(0, maxVisible)
      : disciplineTemplates;
  return (
    <>
      {disciplineTemplates.length === 0 ? (
        <EmptyDisciplineTemplateFallback />
      ) : (
        <div className={clsx(styles.wrapper, className)} role="list">
          {visible.map((d) => (
            <button
              key={d.id}
              className={clsx(
                styles.pill,
                selectedId === d.id && styles.pillSelected,
              )}
              onClick={() => onClick?.(d)}
              role="listitem"
              title={d.description || d.name}
              type="button"
            >
              <div className={styles.left}>
                <div className={styles.icon}>
                  <TbSchool size={18} color="#fff" />
                </div>
                <div className={styles.text}>
                  <div className={styles.name}>{d.name}</div>
                  {d.description && (
                    <div className={styles.desc}>{d.description}</div>
                  )}
                </div>
              </div>

              <div className={styles.meta}>
                {d.updatedAt ? new Date(d.updatedAt).toLocaleDateString() : ""}
              </div>
            </button>
          ))}

          {maxVisible && disciplineTemplates.length > maxVisible && (
            <div className={styles.moreInfo}>
              +{disciplineTemplates.length - maxVisible}
            </div>
          )}
        </div>
      )}
    </>
  );
};
export default React.memo(DisciplineTemplatePillsList);
