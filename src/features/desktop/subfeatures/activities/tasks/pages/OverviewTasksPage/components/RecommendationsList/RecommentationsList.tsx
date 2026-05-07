import React from "react";
import styles from "./RecommendationsList.module.scss";
import { RecommendationsListProps } from "./types";

const RecommendationsList: React.FC<RecommendationsListProps> = ({ items }) => {
  return (
    <ul className={styles.list}>
      {items.map((item, index) => (
        <li className={styles.card} key={index}>
          <div className={styles.accent} />
          <div className={styles.body}>
            <div className={styles.title}>{item.title}</div>
            {item.meta && <div className={styles.meta}>{item.meta}</div>}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default RecommendationsList;
