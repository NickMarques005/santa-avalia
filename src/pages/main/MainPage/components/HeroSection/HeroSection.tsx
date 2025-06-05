import * as Styled from './HeroSection.styled';
import { HeroSectionProps } from './types';

import { AppExplanationContainer } from './components/AppExplanationContainer';
import { SeeEventsContainer } from './components/SeeEventsContainer';

const HeroSection = ({ goToEvents }: HeroSectionProps) => {
    return (
        <Styled.Container>
            <Styled.SectionWrapper>
                <AppExplanationContainer
                    title="Eventos e Avaliações Acadêmicas da Unisanta"
                    subtitle="Eventos acadêmicos e projetos centralizados em um só lugar, permitindo que avaliadores interajam e atribuam notas de forma prática e eficiente."
                />
                <SeeEventsContainer goToEvents={goToEvents} />
            </Styled.SectionWrapper>
        </Styled.Container>
    );
};

export default HeroSection;
