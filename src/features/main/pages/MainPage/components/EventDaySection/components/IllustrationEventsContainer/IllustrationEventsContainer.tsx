import styles from './IllustrationEventsContainer.module.scss';
import images from '@/shared/utils/ui/images/images';
import { motion } from 'framer-motion';

const IllustrationEventsContainer = () => {
  return (
    <div className={styles.wrapper}>
      <motion.div
        className={styles.halo}
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.1 }}
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.7, 1, 0.7],
        }}
      />

      <div className={styles.illustrationContainer}>
        <motion.img
          src={images.main_images.illustration.main_page_highlights_illustration}
          alt=""
          aria-hidden="true"
          className={styles.illustration}
          draggable={false}
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(18px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          // amount: 0.3 → animação só dispara quando 30% do componente está visível
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        />

        <motion.div
          className={styles.floatLayer}
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4.5,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatType: 'loop',
          }}
        >
          <div className={styles.shadowReflection} />
        </motion.div>
      </div>
    </div>
  );
};

export default IllustrationEventsContainer;