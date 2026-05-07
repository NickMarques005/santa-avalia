import styles from './EventExplanationSection.module.scss';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import React from 'react';
import images from '@/shared/utils/ui/images/images';
import TrailLink from '@/shared/components/controls/toggle/link/TrailLink/TrailLink';

const EventExplanationSection = () => {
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
  const handleMouseLeave = () => { motionX.set(0.5); motionY.set(0.5); };

  const inViewTriggered = useRef(false);

  return (
    <div className={styles.section}>
      <motion.div
        className={styles.imageContainer}
        style={{ rotateX, rotateY, perspective: 1000 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, x: -60, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div className={styles.imageInner} style={{ x: translateX, y: translateY }}>
          <motion.img className={styles.imageShadow} src={images.main_images.illustration.main_page_event_illustration} alt="" aria-hidden />
          <motion.img className={styles.image} src={images.main_images.illustration.main_page_event_illustration} alt="Organização de Eventos Acadêmicos" />
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.glassCard}
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut', delay: 0.15 }}
        viewport={{ once: true, margin: '-60px' }}
        onViewportEnter={() => { inViewTriggered.current = true; }}
      >
        <div className={styles.glowSource} aria-hidden />

        <div className={styles.cardContent}>
          <h4 className={styles.cardTitle}>
            Gerencie projetos, datas e participantes com facilidade
          </h4>
          <p className={styles.cardText}>
            Crie eventos como feiras de ciências, bancas de TCC e apresentações. Cadastre projetos dos
            alunos, defina avaliadores e acompanhe tudo em tempo real em uma plataforma clara e intuitiva.
          </p>

          <div className={styles.footerContainer}>
            <TrailLink href="/#" fontSize={'1.1rem'}>
              Ver como funciona
            </TrailLink>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default EventExplanationSection;