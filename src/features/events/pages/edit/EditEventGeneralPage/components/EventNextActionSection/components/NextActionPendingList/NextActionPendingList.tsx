import React from "react";
import styles from "./NextActionPendingList.module.scss";
import { NextActionPendingListProps } from "./types";
import NextActionPendingItem from "../NextActionPendingItem";

const NextActionPendingList: React.FC<NextActionPendingListProps> = ({
  title,
  pendings,
  maxVisible = 4,
}) => {
  const visible = pendings.slice(0, maxVisible);
  const hiddenCount = pendings.length - visible.length;

  return (
    <div className={styles.pendings}>
      {title && <p className={styles.title}>{title}</p>}
      <ul className={styles.list}>
        {visible.map((pending) => (
          <NextActionPendingItem key={pending.id} pending={pending} />
        ))}
      </ul>
      {hiddenCount > 0 && (
        <p className={styles.more}>
          + {hiddenCount} {hiddenCount === 1 ? "item" : "itens"}
        </p>
      )}
    </div>
  );
};

export default NextActionPendingList;
