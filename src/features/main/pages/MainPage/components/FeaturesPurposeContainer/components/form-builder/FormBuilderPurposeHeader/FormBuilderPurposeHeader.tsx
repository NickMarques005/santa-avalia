import FormBuilderIcon from '../FormBuilderIcon';
import styles from './FormBuilderPurposeHeader.module.scss';
import { motion } from 'framer-motion';

const FormBuilderPurposeHeader = () => {
  return (
    <motion.div
      className={styles.header}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-60px' }}
    >
      <FormBuilderIcon />
      <div className={styles.text}>
        <span className={styles.tag}>Construtor de Formulários</span>
        <h3 className={styles.title}>Construa formulários inteligentes para avaliações acadêmicas</h3>
      </div>
    </motion.div>
  );
};

export default FormBuilderPurposeHeader;