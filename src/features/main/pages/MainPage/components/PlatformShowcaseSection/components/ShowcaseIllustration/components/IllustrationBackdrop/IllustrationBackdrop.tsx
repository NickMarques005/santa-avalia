import styles from "./IllustrationBackdrop.module.scss";

// Fundo das cenas: gradiente vinho, glow coral embaixo à direita e linhas
// diagonais no canto de cima à esquerda (esmaecidas nas pontas)
const IllustrationBackdrop = () => (
  <div className={styles.backdrop}>
    <span className={styles.lines} />
  </div>
);

export default IllustrationBackdrop;
