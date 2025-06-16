import styles from './PurposeEventSection.module.scss';

const PurposeEventSection = () => {
    return (
        <section className={styles.section}>
            <div className={styles.content}>
                <div className={styles.imageWrapper}>
                    <img
                        className={styles.image}
                        src="https://ik.imagekit.io/ogsugi6fx/santa-avalia/santa-avalia-main-event-section-illustration-calendar.png?updatedAt=1748146108186"
                        alt="Organização de Eventos"
                    />
                </div>

                <div className={styles.textWrapper}>
                    <h2>Organize eventos de forma flexível e profissional</h2>
                    <p>
                        Crie e gerencie eventos acadêmicos de forma simples e eficiente.
                        Defina datas, horários, participantes e acompanhe tudo de maneira organizada em uma plataforma fácil de usar.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PurposeEventSection;