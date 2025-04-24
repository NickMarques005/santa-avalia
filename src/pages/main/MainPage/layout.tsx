import ModelSection from "./components/structure/section/ModelSection";
import WaveBackground from "./components/structure/background/WaveBackground";
import MainPageHeader from "../../../shared-components/header/MainPageHeader";
import HeroSection from "./components/structure/section/HeroSection";
import "@styles/sections/main-section.css";
import "./styles.css";

const MainLayout = () => {

    return (
        <div className={"main-container"}>
            {/* Header */}
            <MainPageHeader />
            {/* Background */}
            <WaveBackground />
            <div className={"content-container"}>
                {/* Hero Section */}
                <HeroSection />
                {/* Model Section */}
                <ModelSection />
            </div>
        </div>
    );
};

export default MainLayout;