import styles from "./HeroSection.module.scss";
import { HeroSectionProps } from "./types";
import { AppExplanationContainer } from "./components/AppExplanationContainer";
import { SeeEventsContainer } from "./components/SeeEventsContainer";

const HeroSection = ({ goToEvents }: HeroSectionProps) => {
  return (
    <section className={styles.container}>
      <div className={styles.sectionWrapper}>
        <AppExplanationContainer
          title="Eventos e Avaliações Acadêmicas da Unisanta"
          subtitle="Eventos acadêmicos e projetos centralizados em um só lugar, permitindo que avaliadores interajam e atribuam notas de forma prática e eficiente."
        >
          <SeeEventsContainer goToEvents={goToEvents} />
        </AppExplanationContainer>
      </div>
    </section>
  );
};

export default HeroSection;
