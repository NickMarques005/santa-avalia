import * as Styled from './PurposeEventSection.styled';

const PurposeEventSection = () => {
    return (
        <Styled.Section>
            <Styled.Content>
                <Styled.ImageWrapper>
                    <Styled.Image
                        src="https://ik.imagekit.io/ogsugi6fx/santa-avalia/santa-avalia-main-event-section-illustration-calendar.png?updatedAt=1748146108186"
                        alt="Organização de Eventos"
                    />
                </Styled.ImageWrapper>

                <Styled.TextWrapper>
                    <h2>Organize eventos de forma flexível e profissional</h2>
                    <p>
                        Crie e gerencie eventos acadêmicos de forma simples e eficiente.
                        Defina datas, horários, participantes e acompanhe tudo de maneira organizada em uma plataforma fácil de usar.
                    </p>
                </Styled.TextWrapper>
            </Styled.Content>
        </Styled.Section>
    );
};

export default PurposeEventSection;
