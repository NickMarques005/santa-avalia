import { FooterBottomSection } from "./components/FooterBottomSection";
import { FooterBrandSection } from "./components/FooterBrandSection";
import { FooterLinksSection } from "./components/FooterLinksSection";
import * as Styled from "./MainPageFooter.styled";

const MainPageFooter: React.FC = () => {
  return (
    <Styled.Footer>
      <Styled.Wrapper>
        <Styled.TopSection>
          <FooterBrandSection />
          <FooterLinksSection />
        </Styled.TopSection>

        <Styled.Divider />

        <FooterBottomSection />
      </Styled.Wrapper>
    </Styled.Footer>
  );
};

export default MainPageFooter;
