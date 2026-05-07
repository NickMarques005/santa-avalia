import React from 'react';
import styles from './EventPathSection.module.scss';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants, ICON_SIZE_PEAK } from './constants/eventPathAnimations';
import { useEventPathAnimation } from './hooks/useEventPathAnimation';
import { EVENT_STEP_ITEMS } from './constants/eventStepItems';

const EventPathSection = () => {
  const {
    containerRef,
    isInView,
    poweredOn,
    connectorFill,
    connectorShimmerKey,
    connectorShimmerOn,
    connectorWaveKey,
    connectorWaveOn
  } = useEventPathAnimation();
  return <div className={styles.pathSection}>
    {/* header */}
    <motion.div className={styles.headerBlock} initial={{
      opacity: 0,
      y: 20
    }} whileInView={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.52
    }} viewport={{
      once: true
    }}>
      <span className={styles.eyebrow}>Fluxo de trabalho</span>
      <h3 className={styles.sectionTitle}>
        Do cadastro à avaliação, em quatro etapas
      </h3>
    </motion.div>

    {/* steps row */}
    <motion.div ref={containerRef} className={styles.stepsRow} variants={containerVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
      {EVENT_STEP_ITEMS.map((step, index) => {
        const on = poweredOn[index];
        const isLast = index === EVENT_STEP_ITEMS.length - 1;
        return <React.Fragment key={step.label}>
          {/* card */}
          <motion.div className={`${styles.stepCard} ${on ? styles.stepCardActive : ''}`} variants={itemVariants}>
            <motion.div data-sphere={index} className={[styles.sphere, on ? styles.sphereActive : ''].join(' ')}>
              <div className={styles.sphereHighlight} aria-hidden />
              <div className={styles.sphereReflection} aria-hidden />

              <motion.div data-icon={index} className={styles.sphereIcon}>
                {step.icon && <step.icon size={ICON_SIZE_PEAK} color="currentColor" />}
              </motion.div>

              <motion.div data-ring={index} className={styles.sphereGlowRing} />
            </motion.div>

            <div className={styles.stepTextBlock}>
              <motion.p className={`${styles.stepLabel} ${on ? styles.stepLabelActive : ''}`} animate={{
                opacity: on ? 1 : 0.4
              }} transition={{
                duration: 0.5
              }}>
                {step.label}
              </motion.p>

              <motion.p className={styles.stepDescription} animate={{
                opacity: on ? 0.85 : 0.3
              }} transition={{
                duration: 0.5
              }}>
                {step.description}
              </motion.p>
            </div>
          </motion.div>

          {/* connector */}
          {!isLast && <motion.div className={styles.connector} variants={itemVariants} aria-hidden>
            {/* Static dim track */}
            <div className={styles.connectorTrack} />

            {/* Powered fill — mounts once; drift + spark are pure CSS */}
            {connectorFill[index] && <>
              {/* Glowing cable */}
              <div className={styles.connectorFill} />

              {/* Slow-drifting bright hotspot */}
              <div className={styles.connectorFillDrift} />

              {/* Two independent sparks that fly across the wire */}
              <div className={styles.connectorSpark1} />
              <div className={styles.connectorSpark2} />
            </>}

            {/* One-shot power-on shimmer (Phase B) */}
            {connectorShimmerOn[index] && <div key={`shimmer-${index}-${connectorShimmerKey[index]}`} className={styles.connectorPowerShimmer} />}

            {/* Wave shimmer overlay (Phase C) */}
            {connectorWaveOn[index] && connectorFill[index] && <div key={`wave-${index}-${connectorWaveKey[index]}`} className={styles.connectorWaveShimmer} />}
          </motion.div>}
        </React.Fragment>;
      })}
    </motion.div>
  </div>;
};

export default EventPathSection;