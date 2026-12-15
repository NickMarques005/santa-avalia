import { CSSProperties } from "react";
import styles from "./FolderArt.module.scss";

// Pasta rosa em volume (fundo com aba, folha e frente inclinada); a largura
// define tudo, a altura segue a proporção
const FolderArt = ({ width, className }: { width: number; className?: string }) => (
  <span className={`${styles.folder} ${className ?? ""}`} style={{ "--folder-w": `${width}px` } as CSSProperties}>
    <span className={styles.back} />
    <span className={styles.paper} />
    <span className={styles.front} />
  </span>
);

export default FolderArt;
