import styles from "./MainLayout.module.scss";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useStartAppHandling } from "@/shared/hooks/main/useStartAppHandling";
import CTASection from "../components/CTASection";
import HeroSection from "../components/HeroSection";
import ModelSection from "../components/ModelSection";
import PurposeEventSection from "../components/PurposeEventSection";
import PurposeFormBuilderSection from "../components/PurposeFormBuilderSection";
import HighlightsSection from "../components/HighlightsSection";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { WaveBackground } from "@/features/main/components/WaveBackground";
import GlowOverlay from "../components/GlowOverlay";
import EvaluationSlideSection from "../components/EvaluationSlideSection";

const MainLayout = () => {
    const { navigateToEvents } = useMainNavigation();
    const { handleStartApp } = useStartAppHandling();
    const { isMobileOrTablet } = useResponsive();

    return (
        <div className={styles.mainContainer}>
            <div className={styles.mainHeroWrapper}>

                <WaveBackground topOffset={"20rem"} />

                {isMobileOrTablet && <ModelSection />}

                <div className={styles.initialContentGrid}>
                    <div className={styles.initContainer}>
                        <HeroSection goToEvents={navigateToEvents} />
                        {!isMobileOrTablet && <ModelSection />}
                    </div>
                </div>
            </div>
            <GlowOverlay />

            <div className={styles.purposeWrapper}>
                <PurposeEventSection />
                <PurposeFormBuilderSection />
            </div>

            <div className={styles.highlightsWrapper}>
                <HighlightsSection />
            </div>

            <div className={styles.evaluationWrapper}>
                <EvaluationSlideSection />
            </div>

            <div className={styles.ctaWrapper}>
                <CTASection handleStartApp={handleStartApp} />
            </div>
        </div>
    );
};

export default MainLayout;
