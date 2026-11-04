import { FC } from "react";
import styles from "./CurrentSessionBadge.module.scss";

const CurrentSessionBadge: FC = () => (
  <span className={styles.badge}>Esta sessão</span>
);

export default CurrentSessionBadge;
