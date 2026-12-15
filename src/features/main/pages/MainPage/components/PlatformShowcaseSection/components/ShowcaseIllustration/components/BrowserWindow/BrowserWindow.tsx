import { LuLock, LuStar } from "react-icons/lu";
import styles from "./BrowserWindow.module.scss";
import { BrowserWindowProps } from "./types";

// Janela de navegador (3 pontos + barra de URL); posição e tamanho vêm da cena
const BrowserWindow = ({ url, className, children }: BrowserWindowProps) => (
  <div className={`${styles.window} ${className ?? ""}`}>
    <div className={styles.chrome}>
      <span className={styles.dots}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.address}>
        <LuLock className={styles.lock} />
        <span className={styles.url}>{url}</span>
        <LuStar className={styles.bookmark} />
      </span>
    </div>
    <div className={styles.body}>{children}</div>
  </div>
);

export default BrowserWindow;
