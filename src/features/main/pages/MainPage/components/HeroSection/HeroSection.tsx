import styles from "./HeroSection.module.scss";
import { HeroSectionProps } from "./types";
import { AppExplanationContainer } from "./components/AppExplanationContainer";
import { SeeEventsContainer } from "./components/SeeEventsContainer";
import { motion } from "framer-motion";

const HeroSection = ({ goToEvents }: HeroSectionProps) => {
  return (
    <section className={styles.container}>
      <motion.div
        className={styles.sectionWrapper}
        initial={{
          opacity: 0,
          scale: 1.25,
          y: 32,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          // Spring separado por prop — cada uma tem peso visual diferente
          opacity: {
            type: "tween",
            ease: "easeOut",
            duration: 1.2,
          },
          scale: {
            type: "spring",
            stiffness: 60,
            damping: 18,
            mass: 1.2,
            duration: 2,
          },
          y: {
            type: "spring",
            stiffness: 55,
            damping: 16,
            mass: 1.1,
            duration: 2,
          },
        }}
        // Hint pro browser — scale e transform na mesma camada
        style={{ willChange: "transform, opacity" }}
      >
        <AppExplanationContainer
          title="Eventos e Avaliações Acadêmicas da Unisanta"
          subtitle="Eventos acadêmicos e projetos centralizados em um só lugar, permitindo que avaliadores interajam e atribuam notas de forma prática e eficiente."
        >
          <SeeEventsContainer goToEvents={goToEvents} />
        </AppExplanationContainer>
      </motion.div>
    </section>
  );
};

export default HeroSection;
