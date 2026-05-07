import styles from "./MainPage.module.scss";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useStartAppHandling } from "@/shared/hooks/main/useStartAppHandling";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { WaveBackground } from "@/features/main/pages/MainPage/components/WaveBackground";
import ModelSection from "./components/ModelSection";
import HeroSection from "./components/HeroSection";
import GlowOverlay from "./components/GlowOverlay";
import HighlightsSection from "./components/HighlightsSection";
import FeaturesShowcaseSection from "./components/FeaturesShowcaseSection";
import CTASection from "./components/CTASection";
import HeroBackground from "./components/HeroBackground";
import FeaturesPurposeContainer from "./components/FeaturesPurposeContainer";

const MainPage = () => {
  const { navigateToEvents } = useMainNavigation();
  const { handleStartApp } = useStartAppHandling();
  const { isMobileOrTablet, isMobileLargeDown, isTabletLargeDown } =
    useResponsive();

  return (
    <div className={styles.mainContainer}>
      <div className={styles.mainHeroWrapper}>
        <HeroBackground />

        <WaveBackground
          topOffset={
            isMobileLargeDown ? "16rem" : isTabletLargeDown ? "24rem" : "20rem"
          }
        />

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
        <FeaturesPurposeContainer />
      </div>

      <div className={styles.highlightsWrapper}>
        <HighlightsSection />
      </div>

      <div className={styles.featuresShowcaseWrapper}>
        <FeaturesShowcaseSection />
      </div>

      <div className={styles.ctaWrapper}>
        <CTASection handleStartApp={handleStartApp} />
      </div>
    </div>
  );
};

export default MainPage;
