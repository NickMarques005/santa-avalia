import * as Styled from "./FooterBottomSection.styled";
import { useFooterBottomSection } from "./hooks/useFooterBottomSection";

const FooterBottomSection: React.FC = () => {
  const { year } = useFooterBottomSection();

  return (
    <Styled.BottomSection>
      <p>© {year} Santa Avalia. Todos os direitos reservados.</p>
      <p>
        <a href="#">Política de Cookies</a> |{" "}
        <a href="#">Política de Privacidade</a> |{" "}
        <a href="#">Termos de Uso</a>
      </p>
    </Styled.BottomSection>
  );
};

export default FooterBottomSection;
