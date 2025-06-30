import styles from "./MainLayout.module.scss";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useStartAppHandling } from "@/shared/hooks/main/useStartAppHandling";
import CTASection from "../components/CTASection";
import HeroSection from "../components/HeroSection";
import ModelSection from "../components/ModelSection";
import PurposeEventSection from "../components/PurposeEventSection";
import PurposeFormBuilderSection from "../components/PurposeFormBuilderSection";
import HighlightsSection from "../components/HighlightsSection";
import { WaveBackground } from "@/features/main/components/WaveBackground";
import { useResponsive } from "@/shared/hooks/ui/useResponsive";

const MainLayout = () => {
    const { navigateToEvents } = useMainNavigation();
    const { handleStartApp } = useStartAppHandling();
    const { isMobileOrTablet } = useResponsive();

    return (
        <div className={styles.mainContainer}>
            <div className={styles.mainHeroWrapper}>
                <WaveBackground topOffset={"26rem"} />
                {isMobileOrTablet && <ModelSection />}
                <div className={styles.initialContentGrid}>
                    <div className={styles.initContainer}>
                        <HeroSection goToEvents={navigateToEvents} />
                        {!isMobileOrTablet && <ModelSection />}
                    </div>
                </div>
            </div>

            <div className={styles.purposeWrapper}>
                <PurposeEventSection />
                <div className={styles.divider} />
                <PurposeFormBuilderSection />
            </div>

            <div className={styles.highlightsWrapper}>
                <HighlightsSection />
            </div>

            <div className={styles.ctaWrapper}>
                <CTASection handleStartApp={handleStartApp} />
            </div>
        </div>
    );
};

export default MainLayout;
