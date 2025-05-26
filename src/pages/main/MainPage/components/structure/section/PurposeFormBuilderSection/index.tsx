import styles from './purposeFormBuilderSection.module.css';

const PurposeFormBuilderSection = () => {
    return (
        <section className={styles.purposeSection}>
            <div className={styles.content}>
                <div className={styles.textWrapper}>
                    <h2>Construa formulários inteligentes para avaliações</h2>
                    <p>
                        Crie formulários sob medida para cada evento ou projeto.
                        Defina critérios e campos de forma fácil, garantindo avaliações claras, padronizadas e alinhadas aos seus objetivos.
                    </p>
                </div>
                <div className={styles.imageWrapper}>
                    {
                        <img src={"https://ik.imagekit.io/ogsugi6fx/santa-avalia/santa-avalia-main-form-builder-section-illustration-1.png?updatedAt=1748156902386"} alt="Construtor de Formulários" />
                    }
                </div>
            </div>
        </section>
    );
};

export default PurposeFormBuilderSection;
