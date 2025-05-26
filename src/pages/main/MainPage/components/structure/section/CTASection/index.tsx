import styles from './ctaSection.module.css';

interface CTASectionProps {
    handleStartApp: () => void;
}

const CTASection = ({
    handleStartApp
}: CTASectionProps) => {


    return (
        <section className={styles.ctaSection}>
            <div className={styles.backgroundParallelogram}>
                <h2 className={styles.backgroundText}>Conecte, Avalie</h2>
            </div>

            <div className={styles.wrapper}>
                <img src={"https://ik.imagekit.io/ogsugi6fx/santa-avalia/CTA_Section.png?updatedAt=1748107950597"} alt={"imagem-santa-avalia-cta"} />
                <button
                    onClick={handleStartApp}
                    className={styles.ctaButton}
                >
                    Começar Agora
                </button>
            </div>
        </section>
    );
};

export default CTASection;
