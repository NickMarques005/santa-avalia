import ModelSection from "./components/structure/section/ModelSection";
import HeroSection from "./components/structure/section/HeroSection";
import styles from "./mainLayout.module.css";
import PurposeEventSection from "./components/structure/section/PurposeEventSection";
import PurposeFormBuilderSection from "./components/structure/section/PurposeFormBuilderSection";
import HighlightsSection from "./components/structure/section/HighlightsSection";
import CTASection from "./components/structure/section/CTASection";
import WaveBackground from "../shared-page-structures/background/WaveBackground";

const MainLayout = () => {

    return (
        <div className={styles.mainContainer}>
            {/* Background */}
            <div className={styles.mainHeroWrapper}>
                <WaveBackground topOffset={"26rem"}/>
                <div className={styles.initialContentGrid}>
                    <div className={styles.initContainer}>
                        {/* Hero Section */}
                        <HeroSection />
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
                <CTASection/>
            </div>
        </div>
    );
};

export default MainLayout;