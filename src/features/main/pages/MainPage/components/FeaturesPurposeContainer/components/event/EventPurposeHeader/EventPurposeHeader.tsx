import styles from './EventPurposeHeader.module.scss';
import { motion } from 'framer-motion';
import CalendarStarIcon from '../CalendarStarIcon';

const EventPurposeHeader = () => {
  return (
    <motion.div
      className={styles.header}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-60px' }}
    >
      <CalendarStarIcon />
      <div className={styles.text}>
        <span className={styles.tag}>Gestão de Eventos</span>
        <h3 className={styles.title}>Organize eventos acadêmicos de forma flexível e profissional</h3>
      </div>
    </motion.div>
  );
};

export default EventPurposeHeader;