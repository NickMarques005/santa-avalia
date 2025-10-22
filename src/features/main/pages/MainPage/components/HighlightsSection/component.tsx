import { FaMagic, FaRobot, FaRegCommentDots } from 'react-icons/fa';
import styles from './HighlightsSection.module.scss';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import IllustrationEventsContainer from './components/IllustrationEventsContainer';

const cards = [
  {
    icon: <FaMagic />,
    title: 'Experiência Intuitiva',
    text: 'Interface pensada para tornar o processo de avaliação e organização de eventos simples, agradável e produtivo.',
    image: 'https://images.pexels.com/photos/6502328/pexels-photo-6502328.jpeg',
    video: 'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm?updatedAt=1751900702781',
  },
  {
    icon: <FaRobot />,
    title: 'Automatização de Processos',
    text: 'Relatórios automáticos, cálculos de médias e organização de avaliações sem esforço manual.',
    image: 'https://images.pexels.com/photos/6212801/pexels-photo-6212801.jpeg',
    video: 'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm?updatedAt=1751900702781',
  },
  {
    icon: <FaRegCommentDots />,
    title: 'Transparência e Feedback',
    text: 'Feedback claro e estruturado para avaliadores e participantes, fortalecendo o desenvolvimento acadêmico.',
    image: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg',
    video: 'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm?updatedAt=1751900702781',
  },
];

// Variants de animação
const sectionVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

const cardsContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 1.8,
      staggerChildren: 1,
    },
  },
};

const cardItemVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 105,
    rotate: -3,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: 'spring',
      bounce: 0.5,
      duration: 2,
    },
  },
  hover: {
    y: -5,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 16,
    },
  },
};

const underlineVariants = {
  rest: {
    scaleX: 0.1,
    opacity: 0,
  },
  hover: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

const HighlightsSection = () => {
  const controls = useAnimation();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  // Estado para permitir hover só depois da animação inicial
  const [animationDone, setAnimationDone] = useState(false);

  // Estado para controlar qual card está com hover
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const titleControls = useAnimation();
  const illustrationControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible'); // inicia animação principal

      // Animação dos dois elementos com delay manual
      illustrationControls.start({
        opacity: 0.3,
        transition: { duration: 1, delay: 0.6 },
      });

      titleControls.start({
        opacity: 1,
        transition: { duration: 1, delay: 0.6 },
      });

      // Permitir hover nos cards depois de todas as animações
      const timer = setTimeout(() => setAnimationDone(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [isInView, controls, titleControls, illustrationControls]);

  return (
    <motion.section
      ref={sectionRef}
      className={styles.section}
      initial="hidden"
      animate={controls}
      variants={sectionVariants}
    >
      <motion.div className={styles.glassCard}>
        <div className={styles.contentWrapper}>
          <motion.div
            className={styles.titleContainer}
            initial={{ opacity: 0 }}
            animate={titleControls}
          >
            <h2>Funcionalidades que Impulsionam seus Eventos</h2>
            <p>
              Nosso objetivo é tornar a gestão de avaliações e eventos mais simples,
              eficiente e transparente.
            </p>
          </motion.div>

          <motion.div className={styles.grid} variants={cardsContainerVariants}>
            {cards.map((card, i) => (
              <motion.div
                key={i}
                className={styles.card}
                variants={cardItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                whileHover={animationDone ? 'hover' : undefined}
                onMouseEnter={() => animationDone && setHoveredIndex(i)}
                onMouseLeave={() => animationDone && setHoveredIndex(null)}
              >
                <motion.div
                  className={styles.videoBackgroundContainer}
                  variants={{
                    rest: { opacity: 0 },
                    hover: { opacity: 1 },
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <motion.video
                    className={styles.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    variants={{
                      rest: { opacity: 0 },
                      hover: { opacity: 1 },
                    }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    <source src={card.video} type="video/mp4" />
                  </motion.video>
                  <div className={styles.videoOverlayGradient} />
                </motion.div>

                <div className={styles.contentContainer}>
                  <div className={styles.iconWrapper}>{card.icon}</div>
                  <div className={styles.titleTextContainer}>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </div>

                <div className={styles.imageWrapper}>
                  <img
                    src={card.image}
                    alt={card.title}
                    className={styles.image}
                    draggable={false}
                  />
                </div>

                {/* Underline animado controlado pelo estado de hover */}
                <motion.div
                  className={styles.underline}
                  variants={underlineVariants}
                  initial="rest"
                  animate={hoveredIndex === i ? 'hover' : 'rest'}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
        <motion.div
          className={styles.illustrationSlot}
          initial={{ opacity: 1 }}
          animate={illustrationControls}
        >
          <IllustrationEventsContainer />
        </motion.div>

      </motion.div>
    </motion.section>
  );
};

export default HighlightsSection;
