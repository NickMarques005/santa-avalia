import React from 'react';
import styles from './FormBuilderExplanationSection.module.scss';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import images from '@/shared/utils/ui/images/images';
import TrailLink from '@/shared/components/controls/toggle/link/TrailLink/TrailLink';

const FormBuilderExplanationSection = () => {
  const motionX = useMotionValue(0.5);
  const motionY = useMotionValue(0.5);

  const smoothX = useSpring(motionX, { stiffness: 100, damping: 22 });
  const smoothY = useSpring(motionY, { stiffness: 100, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const translateX = useTransform(smoothX, [0, 1], [-5, 5]);
  const translateY = useTransform(smoothY, [0, 1], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    motionX.set((e.clientX - rect.left) / rect.width);
    motionY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    motionX.set(0.5);
    motionY.set(0.5);
  };

  return (
    <div className={styles.section}>
      <motion.div
        className={styles.glassCard}
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut', delay: 0.15 }}
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className={styles.glowSource} aria-hidden />
        <div className={styles.cardContent}>
          <h4 className={styles.cardTitle}>
            Critérios, pesos e rubricas para avaliações precisas e padronizadas
          </h4>
          <p className={styles.cardText}>
            Monte formulários sob medida com escalas lineares, múltipla escolha, rubricas e grades.
            Defina pesos por critério e deixe o sistema calcular a nota final automaticamente.
          </p>
          <div className={styles.footerContainer}>
            <TrailLink href="/#" fontSize={'1.1rem'}>
              Saiba mais sobre formulários
            </TrailLink>
          </div>
        </div>
      </motion.div>

      <motion.div
        className={styles.imageContainer}
        style={{ rotateX, rotateY, perspective: 1000 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, x: 60, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div
          className={styles.imageInner}
          style={{ x: translateX, y: translateY }}
        >
          <motion.img
            className={styles.imageShadow}
            src={images.main_images.illustration.main_page_form_builder_illustration}
            alt=""
            aria-hidden
          />
          <motion.img
            className={styles.image}
            src={images.main_images.illustration.main_page_form_builder_illustration}
            alt="Construtor de Formulários de Avaliação"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default FormBuilderExplanationSection;