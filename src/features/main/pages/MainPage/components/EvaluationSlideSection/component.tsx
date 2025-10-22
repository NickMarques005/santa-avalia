import { motion, useAnimation, useInView, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState, useCallback } from 'react';
import styles from './EvaluationSlideSection.module.scss';
import type { PaperCardProps } from './types';

const papers: PaperCardProps[] = [
  {
    videoUrl: 'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm/ik-video.mp4?updatedAt=1751900702781',
    title: 'Projetos Centralizados',
    description: 'Visualize todas as entregas dos alunos em um ambiente organizado, moderno e intuitivo.',
  },
  {
    videoUrl: 'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm/ik-video.mp4?updatedAt=1751900702781',
    title: 'Avalie com Facilidade',
    description: 'Atribua notas com critérios claros e personalizados, com apenas alguns cliques.',
  },
  {
    videoUrl: 'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm/ik-video.mp4?updatedAt=1751900702781',
    title: 'Feedback que Engaja',
    description: 'Comente diretamente sobre cada entrega, promovendo evolução nos projetos.',
  },
  {
    videoUrl: 'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm/ik-video.mp4?updatedAt=1751900702781',
    title: 'Histórico Inteligente',
    description: 'Acompanhe notas, comentários e evolução de cada aluno ao longo do tempo.',
  },
];

const paperButtons = ['Organização', 'Avaliação', 'Feedback', 'Histórico'];
const angleSpread = [-14, -6, 6, 14];
const offsetSpread = [-320, -100, 100, 320];
const ySpread = [60, 20, 20, 60];
const AUTO_SWITCH_DELAY = 7500;

const EvaluationSlideSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [isEntering, setIsEntering] = useState(true);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.7 });
  const controls = useAnimation();
  const overlayControls = useAnimation();

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const setVideoRef = useCallback((el: HTMLVideoElement | null, index: number) => {
    videoRefs.current[index] = el;
  }, []);

  const handleSelect = (i: number) => {
    if (i === selectedIndex || isTransitioning || isEntering) return;

    setUserInteracted(true);
    setPrevIndex(selectedIndex);
    setIsTransitioning(true);

    setTimeout(() => {
      setSelectedIndex(i);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 400);
    }, 150);
  };

  useEffect(() => {
    if (isInView) {
      papers.forEach((_, i) => {
        const isCurrent = i === selectedIndex;
        const isPrevOrNext = i === selectedIndex - 1 || i === selectedIndex + 1;

        controls.start((index) => {
          if (index !== i) return {};

          return {
            opacity: isCurrent ? 1 : isPrevOrNext ? 0.7 : 0.5,
            scale: isCurrent ? 1.05 : isPrevOrNext ? 0.98 : 0.95,
            y: isCurrent ? ySpread[i] - 12 : ySpread[i],
            x: offsetSpread[i],
            rotate: angleSpread[i],
            transition: {
              delay: prevIndex === null ? i * 0.2 : 0,
              type: 'spring',
              bounce: 0.4,
              duration: 1,
            },
          };
        });
      });

      overlayControls.start({
        opacity: 1,
        y: 0,
        transition: {
          delay: 1.2,
          duration: 1,
          ease: 'easeOut',
        },
      });

      setTimeout(() => setVideoVisible(true), 2200);
    }
  }, [isInView, selectedIndex, controls, overlayControls, prevIndex]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === selectedIndex && videoVisible) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [selectedIndex, videoVisible]);

  useEffect(() => {
    if (userInteracted) return;

    const interval = setInterval(() => {
      if (isTransitioning || isEntering) return;

      setPrevIndex(selectedIndex);
      setSelectedIndex((prev) => (prev + 1) % papers.length);
    }, AUTO_SWITCH_DELAY);

    return () => clearInterval(interval);
  }, [selectedIndex, isTransitioning, userInteracted, isEntering]);

  useEffect(() => {
    if (!userInteracted) return;

    const timeout = setTimeout(() => {
      setUserInteracted(false);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [userInteracted]);

  useEffect(() => {
    if (isInView) {
      const enterTimeout = setTimeout(() => {
        setIsEntering(false);
      }, 1800);

      return () => clearTimeout(enterTimeout);
    }
  }, [isInView]);

  return (
    <section className={styles.section} ref={sectionRef}>
      <div className={styles.glowBackground} />

      <div className={styles.paperFanWrapper}>
        <div className={styles.paperFan}>
          {papers.map((paper, i) => {
            const isCurrent = i === selectedIndex;
            const isPrevOrNext = i === selectedIndex - 1 || i === selectedIndex + 1;

            return (
              <motion.div
                key={i}
                className={styles.paperCard}
                custom={i}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                  y: 100,
                  x: prevIndex !== null ? (i > prevIndex ? 200 : -200) : -200,
                  rotate: 0,
                }}
                onMouseEnter={() => handleSelect(i)}
                onClick={() => handleSelect(i)}
                animate={controls}
                style={{
                  zIndex: isCurrent ? 100 : isPrevOrNext ? 50 : 10 - Math.abs(selectedIndex - i),
                  pointerEvents: isEntering ? 'none' : 'auto',
                }}
              >
                <motion.video
                  key={paper.videoUrl}
                  ref={(el) => setVideoRef(el, i)}
                  className={styles.videoBackground}
                  src={paper.videoUrl}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: !videoVisible ? 0 : isCurrent && videoVisible ? 1 : 0.12,
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
                <div className={styles.overlay} />
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div
        className={styles.infoOverlay}
        initial={{ opacity: 0, y: 30 }}
        animate={overlayControls}
      >
        <div className={styles.toggleSelection}>
          {paperButtons.map((label, i) => (
            <button
              key={i}
              className={i === selectedIndex ? styles.selected : ''}
              onClick={() => handleSelect(i)}
              disabled={isTransitioning || isEntering}
            >
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndex}
            className={styles.titleContainer}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <h3>{papers[selectedIndex].title}</h3>
            <p>{papers[selectedIndex].description}</p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default EvaluationSlideSection;
