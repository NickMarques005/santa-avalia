import { motion } from 'framer-motion';
import { SeeEventsContainerProps } from './types';
import styles from './SeeEventsContainer.module.scss';
import { TbArrowRight } from "react-icons/tb";
const SeeEventsContainer = ({
  goToEvents
}: SeeEventsContainerProps) => {
  return <div className={styles.container}>
      <motion.button className={styles.btnPrimary} onClick={goToEvents} whileHover="hover" whileTap={{
      scale: 0.97
    }} initial={{
      opacity: 0,
      translateY: 8
    }} animate={{
      opacity: 1,
      translateY: 0
    }} transition={{
      duration: 0.45,
      ease: [0.22, 0.9, 0.3, 1],
      delay: 0.4
    }} type="button" aria-label="Ver eventos acadêmicos">
        <motion.span className={styles.btnPrimaryGlow} variants={{
        hover: {
          opacity: 1,
          scale: 1.15
        }
      }} initial={{
        opacity: 0,
        scale: 1
      }} transition={{
        duration: 0.4,
        ease: 'easeOut'
      }} aria-hidden />

        <span className={styles.btnLabel}>Ver Eventos</span>

        <motion.span className={styles.iconWrapper} variants={{
        hover: {
          translateX: 3
        }
      }} transition={{
        duration: 0.25,
        ease: 'easeOut'
      }}>
          <TbArrowRight size={20} color={"currentColor"} />
        </motion.span>
      </motion.button>

      <motion.button className={styles.btnOutline} type="button" aria-label="Saiba como o app funciona" whileHover={{
      borderColor: '#fff',
      color: '#fff'
    }} whileTap={{
      scale: 0.97
    }} initial={{
      opacity: 0,
      translateY: 8
    }} animate={{
      opacity: 1,
      translateY: 0
    }} transition={{
      duration: 0.25,
      ease: [0.22, 0.9, 0.3, 1]
    }}>
        Saiba mais
      </motion.button>
    </div>;
};
export default SeeEventsContainer;