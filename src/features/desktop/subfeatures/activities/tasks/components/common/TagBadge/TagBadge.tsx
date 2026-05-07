import React from "react";
import styles from "./TagBadge.module.scss";
import { TagBadgeProps } from "./types";

const TagBadge: React.FC<TagBadgeProps> = ({ text }) => {
  return <span className={styles.tagBadge}>{text}</span>;
};

export default TagBadge;
