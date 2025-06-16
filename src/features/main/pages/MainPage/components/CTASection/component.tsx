import styles from './CTASection.module.scss';
import { CTASectionProps } from './types';

const CTASection = ({ handleStartApp }: CTASectionProps) => {
    return (
        <section className={styles.container}>
            <div className={styles.backgroundContainer}>
                <h2 className={styles.backgroundText}>Conecte, Avalie</h2>
            </div>

            <div className={styles.wrapper}>
                <img
                    src="https://ik.imagekit.io/ogsugi6fx/santa-avalia/CTA_Section.png?updatedAt=1748107950597"
                    alt="imagem-santa-avalia-cta"
                />
                <button
                    className={styles.ctaButton}
                    onClick={handleStartApp}
                >
                    Começar Agora
                </button>
            </div>
        </section>
    );
};

export default CTASection;