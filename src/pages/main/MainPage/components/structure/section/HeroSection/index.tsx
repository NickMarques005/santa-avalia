import { AppExplanationContainer } from '../../../base/AppExplanationContainer';
import { SeeEventsContainer } from '../../../base/SeeEventsContainer';
import styles from './heroSection.module.css';

interface HeroSectionProps {
    goToEvents: () => void;
}

const HeroSection = ({
    goToEvents
}: HeroSectionProps) => {
    return (
        <div className={styles.heroSection}>
            <div className={styles.sectionWrapper}>
                <AppExplanationContainer
                    title="Eventos e Avaliações Acadêmicas da Unisanta"
                    subtitle="Eventos acadêmicos e projetos centralizados em um só lugar, permitindo que avaliadores interajam e atribuam notas de forma prática e eficiente."
                />
                <SeeEventsContainer 
                    goToEvents={goToEvents}
                />
            </div>
        </div>
    );
};

export default HeroSection;
