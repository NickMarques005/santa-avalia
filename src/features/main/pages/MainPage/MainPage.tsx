import { lazy, Suspense } from "react";
import styles from "./MainPage.module.scss";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useStartAppHandling } from "@/shared/hooks/main/useStartAppHandling";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { WaveBackground } from "@/features/main/pages/MainPage/components/WaveBackground";
import ModelSection from "./components/ModelSection";
import HeroSection from "./components/HeroSection";
import GlowOverlay from "./components/GlowOverlay";
import EventDaySection from "./components/EventDaySection";
import ResultsSection from "./components/ResultsSection";
import CTASection from "./components/CTASection";
import HeroBackground from "./components/HeroBackground";

// Seções abaixo do hero (Showcase, Fluxo, Formulários, Google Forms), carregadas sob demanda
const PurposeSections = lazy(() => import("./components/PlatformSections"));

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

      {/* Um Suspense só para tudo abaixo do hero: enquanto o chunk carrega,
          as seções seguintes não sobem para o lugar das que ainda faltam */}
      <Suspense fallback={null}>
        <div className={styles.purposeWrapper}>
          <PurposeSections />
        </div>

        <div className={styles.highlightsWrapper}>
          <EventDaySection />
        </div>

        <div className={styles.resultsWrapper}>
          <ResultsSection />
        </div>

        <div className={styles.ctaWrapper}>
          <CTASection handleStartApp={handleStartApp} />
        </div>
      </Suspense>
    </div>
  );
};

export default MainPage;
