import * as Styled from './CTASection.styled';
import { CTASectionProps } from './types';

const CTASection = ({ handleStartApp }: CTASectionProps) => {
    return (
        <Styled.Container>
            <Styled.BackgroundParallelogram>
                <Styled.BackgroundText>Conecte, Avalie</Styled.BackgroundText>
            </Styled.BackgroundParallelogram>

            <Styled.Wrapper>
                <img
                    src="https://ik.imagekit.io/ogsugi6fx/santa-avalia/CTA_Section.png?updatedAt=1748107950597"
                    alt="imagem-santa-avalia-cta"
                />
                <Styled.CTAButton onClick={handleStartApp}>
                    Começar Agora
                </Styled.CTAButton>
            </Styled.Wrapper>
        </Styled.Container>
    );
};

export default CTASection;
