import { FaMagic, FaRobot, FaRegCommentDots } from 'react-icons/fa';
import styles from './HighlightsSection.module.scss';

const HighlightsSection = () => {
    return (
        <section className={styles.section}>
            <div className={styles.titleContainer}>
                <h2>Funcionalidades que Impulsionam seus Eventos</h2>
                <p>
                    Nosso objetivo é tornar a gestão de avaliações e eventos mais simples,
                    eficiente e transparente.
                </p>
            </div>

            <div className={styles.container}>
                <div className={styles.card}>
                    <div className={styles.iconWrapper}>
                        <FaMagic />
                    </div>
                    <h3>Experiência Intuitiva</h3>
                    <p>
                        Interface pensada para tornar o processo de avaliação e organização
                        de eventos simples, agradável e produtivo.
                    </p>
                </div>

                <div className={styles.card}>
                    <div className={styles.iconWrapper}>
                        <FaRobot />
                    </div>
                    <h3>Automatização de Processos</h3>
                    <p>
                        Relatórios automáticos, cálculos de médias e organização de avaliações
                        sem esforço manual.
                    </p>
                </div>

                <div className={styles.card}>
                    <div className={styles.iconWrapper}>
                        <FaRegCommentDots />
                    </div>
                    <h3>Transparência e Feedback</h3>
                    <p>
                        Feedback claro e estruturado para avaliadores e participantes,
                        fortalecendo o desenvolvimento acadêmico.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HighlightsSection;