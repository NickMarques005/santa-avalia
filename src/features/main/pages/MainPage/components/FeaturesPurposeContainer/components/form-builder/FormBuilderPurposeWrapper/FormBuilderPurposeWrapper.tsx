import FormBuilderAdvantagesSection from '../FormBuilderAdvantagesSection';
import FormBuilderExplanationSection from '../FormBuilderExplanationSection';
import FormBuilderPurposeHeader from '../FormBuilderPurposeHeader';
import GoogleFormsCompatibilityContainer from '../GoogleFormsCompatibilityContainer';
import styles from './FormBuilderPurposeWrapper.module.scss';
import { motion } from 'framer-motion';

const FormBuilderPurposeWrapper = () => {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-60px' }}
    >
      <FormBuilderPurposeHeader />
      <FormBuilderExplanationSection />
      <GoogleFormsCompatibilityContainer />
      <FormBuilderAdvantagesSection />
    </motion.div>
  );
};

export default FormBuilderPurposeWrapper;