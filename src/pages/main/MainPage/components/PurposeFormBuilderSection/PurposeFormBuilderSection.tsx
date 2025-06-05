import * as Styled from './PurposeFormBuilderSection.styled';

const PurposeFormBuilderSection = () => {
    return (
        <Styled.Section>
            <Styled.Content>
                <Styled.TextWrapper>
                    <h2>Construa formulários inteligentes para avaliações</h2>
                    <p>
                        Crie formulários sob medida para cada evento ou projeto.
                        Defina critérios e campos de forma fácil, garantindo avaliações claras, padronizadas e alinhadas aos seus objetivos.
                    </p>
                </Styled.TextWrapper>

                <Styled.ImageWrapper>
                    <Styled.Image
                        src="https://ik.imagekit.io/ogsugi6fx/santa-avalia/santa-avalia-main-form-builder-section-illustration-1.png?updatedAt=1748156902386"
                        alt="Construtor de Formulários"
                    />
                </Styled.ImageWrapper>
            </Styled.Content>
        </Styled.Section>
    );
};

export default PurposeFormBuilderSection;
