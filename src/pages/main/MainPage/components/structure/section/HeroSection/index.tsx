
import { AppExplanationContainer } from '../../../base/AppExplanationContainer';
import { SeeEventsContainer } from '../../../base/SeeEventsContainer';
import './styles.css';

const HeroSection = () => {
    return (
        <div className={"hero-section"}>
            <div className={"section-wrapper"}>
                <AppExplanationContainer
                    title={"Eventos e Avaliações Acadêmicas da Unisanta"}
                    subtitle={"Eventos acadêmicos e projetos centralizados em um só lugar, permitindo que avaliadores interajam e atribuam notas de forma prática e eficiente."}
                />
                <SeeEventsContainer />
            </div>
        </div>
    )
}

export default HeroSection;