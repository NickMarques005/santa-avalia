import styles from "./CtaSection.module.scss";

const CtaSection = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.sectionContent}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Pronto para transformar seus eventos?</h2>
          <p className={styles.ctaSubtitle}>
            Junte-se a centenas de professores e coordenadores que já estão usando nossa plataforma
          </p>
          <div className={styles.ctaButtons}>
            <button className={styles.ctaButtonPrimary}>Começar Agora</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;