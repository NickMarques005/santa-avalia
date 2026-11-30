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
          title="Avaliação acadêmica,"
          highlight="do evento ao resultado."
          subtitle="Organize eventos acadêmicos, avalie projetos por critério e acompanhe os resultados em relatórios completos, tudo em um só lugar."
        >
          <SeeEventsContainer goToEvents={goToEvents} />
        </AppExplanationContainer>
      </motion.div>
    </section>
  );
};

export default HeroSection;
