import * as Styled from "./MainLayout.styled";
import { useMainNavigation } from "@/hooks/navigation/nav-types/useMainNavigation";
import { useStartAppHandling } from "@/hooks/main/useStartAppHandling";
import { CTASection } from "../components/CTASection";
import { HeroSection } from "../components/HeroSection";
import { ModelSection } from "../components/ModelSection";
import { PurposeEventSection } from "../components/PurposeEventSection";
import { PurposeFormBuilderSection } from "../components/PurposeFormBuilderSection";
import { HighlightsSection } from "../components/HighlightsSection";
import { WaveBackground } from "../../shared-page-structures/background/WaveBackground";

const MainLayout = () => {
    const { navigateToEvents } = useMainNavigation();
    const { handleStartApp } = useStartAppHandling();

    return (
        <Styled.MainContainer>
            <Styled.MainHeroWrapper>
                <WaveBackground topOffset={"26rem"} />
                <Styled.InitialContentGrid>
                    <Styled.InitContainer>
                        <HeroSection goToEvents={navigateToEvents} />
                        <ModelSection />
                    </Styled.InitContainer>
                </Styled.InitialContentGrid>
            </Styled.MainHeroWrapper>

            <Styled.PurposeWrapper>
                <PurposeEventSection />
                <Styled.Divider />
                <PurposeFormBuilderSection />
            </Styled.PurposeWrapper>

            <Styled.HighlightsWrapper>
                <HighlightsSection />
            </Styled.HighlightsWrapper>

            <Styled.CTAWrapper>
                <CTASection handleStartApp={handleStartApp} />
            </Styled.CTAWrapper>
        </Styled.MainContainer>
    );
};

export default MainLayout;
