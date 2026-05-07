import styles from './HighlightsHeader.module.scss';
import { motion } from 'framer-motion';
import { FaMagic } from 'react-icons/fa';

const HighlightsHeader = () => {
  return (
    <motion.div
      className={styles.header}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-60px' }}
    >
      <div className={styles.iconWrapper}>
        <FaMagic />
      </div>

      <div className={styles.text}>
        <span className={styles.tag}>Funcionalidades</span>
        <h2 className={styles.title}>
          Funcionalidades que Impulsionam seus Eventos
        </h2>
        <p className={styles.description}>
          Nosso objetivo é tornar a gestão de avaliações e eventos mais simples,
          eficiente e transparente.
        </p>
      </div>
    </motion.div>
  );
};

export default HighlightsHeader;