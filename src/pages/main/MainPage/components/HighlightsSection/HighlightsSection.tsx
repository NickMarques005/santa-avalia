import { FaMagic, FaRobot, FaRegCommentDots } from 'react-icons/fa';
import * as Styled from './HighlightsSection.styled';

const HighlightsSection = () => {
    return (
        <Styled.Section>
            <Styled.TitleContainer>
                <h2>Funcionalidades que Impulsionam seus Eventos</h2>
                <p>
                    Nosso objetivo é tornar a gestão de avaliações e eventos mais simples,
                    eficiente e transparente.
                </p>
            </Styled.TitleContainer>

            <Styled.Container>
                <Styled.Card>
                    <Styled.IconWrapper>
                        <FaMagic />
                    </Styled.IconWrapper>
                    <h3>Experiência Intuitiva</h3>
                    <p>
                        Interface pensada para tornar o processo de avaliação e organização
                        de eventos simples, agradável e produtivo.
                    </p>
                </Styled.Card>

                <Styled.Card>
                    <Styled.IconWrapper>
                        <FaRobot />
                    </Styled.IconWrapper>
                    <h3>Automatização de Processos</h3>
                    <p>
                        Relatórios automáticos, cálculos de médias e organização de avaliações
                        sem esforço manual.
                    </p>
                </Styled.Card>

                <Styled.Card>
                    <Styled.IconWrapper>
                        <FaRegCommentDots />
                    </Styled.IconWrapper>
                    <h3>Transparência e Feedback</h3>
                    <p>
                        Feedback claro e estruturado para avaliadores e participantes,
                        fortalecendo o desenvolvimento acadêmico.
                    </p>
                </Styled.Card>
            </Styled.Container>
        </Styled.Section>
    );
};

export default HighlightsSection;
