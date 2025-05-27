import ModelSection from "./components/structure/section/ModelSection";
import HeroSection from "./components/structure/section/HeroSection";
import styles from "./mainLayout.module.css";
import PurposeEventSection from "./components/structure/section/PurposeEventSection";
import PurposeFormBuilderSection from "./components/structure/section/PurposeFormBuilderSection";
import HighlightsSection from "./components/structure/section/HighlightsSection";
import CTASection from "./components/structure/section/CTASection";
import WaveBackground from "../shared-page-structures/background/WaveBackground";
import { useMainNavigation } from "@/hooks/navigation/nav-types/useMainNavigation";
import { useStartAppHandling } from "@/hooks/main/useStartAppHandling";

const MainLayout = () => {
    const { navigateToEvents } = useMainNavigation();
    const { handleStartApp } = useStartAppHandling();

    return (
        <div className={styles.mainContainer}>
            {/* Background */}
            <div className={styles.mainHeroWrapper}>
                <WaveBackground topOffset={"26rem"}/>
                <div className={styles.initialContentGrid}>
                    <div className={styles.initContainer}>
                        {/* Hero Section */}
                        <HeroSection goToEvents={navigateToEvents}/>
                        {/* Model Section */}
                        <ModelSection />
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
                <CTASection handleStartApp={handleStartApp}/>
            </div>
        </div>
    );
};

export default MainLayout;