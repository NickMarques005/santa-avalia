import styles from "./GlowOverlay.module.scss";

const GlowOverlay = () => {
  return (
    <div className={styles.glowWrapper}>
      <div className={styles.glowOverlay}>
        <div className={styles.extraGlow} />
        <div className={styles.focalLight} />
      </div>
    </div>
  );
};

export default GlowOverlay;
