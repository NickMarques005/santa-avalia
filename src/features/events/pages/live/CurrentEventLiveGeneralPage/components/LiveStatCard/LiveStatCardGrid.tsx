import React from "react";
import styles from "./LiveStatCardGrid.module.scss";

// 4 cards por linha → 2 → 1 conforme a LARGURA DISPONÍVEL (container query no
// wrapper, não a viewport): a aba Geral vive dentro de um ScreenFrame que
// muda de largura com a sidebar, então media query da janela erraria o corte.
const LiveStatCardGrid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={styles.wrapper}>
    <div className={styles.grid}>{children}</div>
  </div>
);

export default LiveStatCardGrid;
