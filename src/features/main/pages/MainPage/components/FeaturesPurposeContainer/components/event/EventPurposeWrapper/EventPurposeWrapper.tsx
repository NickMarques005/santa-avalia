import EventExplanationSection from '../EventExplanationSection';
import EventPathSection from '../EventPathSection';
import EventPurposeHeader from '../EventPurposeHeader';
import styles from './EventPurposeWrapper.module.scss';
import { motion } from 'framer-motion';

const EventPurposeWrapper = () => {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-60px' }}
    >
      <EventPurposeHeader />
      <EventExplanationSection />
      <EventPathSection />
    </motion.div>
  );
};

export default EventPurposeWrapper;