import * as Styled from "./MainLayout.styled";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useStartAppHandling } from "@/shared/hooks/main/useStartAppHandling";
import { CTASection } from "../components/CTASection";
import { HeroSection } from "../components/HeroSection";
import { ModelSection } from "../components/ModelSection";
import { PurposeEventSection } from "../components/PurposeEventSection";
import { PurposeFormBuilderSection } from "../components/PurposeFormBuilderSection";
import { HighlightsSection } from "../components/HighlightsSection";
import { WaveBackground } from "../../shared-page-structures/background/WaveBackground";
import { useBreakpoint } from "@/shared/hooks/ui/useBreakpoint";

const MainLayout = () => {
    const { navigateToEvents } = useMainNavigation();
    const { handleStartApp } = useStartAppHandling();
    const breakpoint = useBreakpoint();

    const isMobileOrTablet = breakpoint === 'xs' || breakpoint === 'sm' || breakpoint === 'md';

    return (
        <Styled.MainContainer>
            <Styled.MainHeroWrapper>
                <WaveBackground topOffset={"26rem"} />
                {isMobileOrTablet && <ModelSection />}
                <Styled.InitialContentGrid>
                    <Styled.InitContainer>
                        <HeroSection goToEvents={navigateToEvents} />
                        {!isMobileOrTablet && <ModelSection />}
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
