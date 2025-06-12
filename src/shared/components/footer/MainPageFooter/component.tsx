import { FooterBottomSection } from "./components/FooterBottomSection";
import { FooterBrandSection } from "./components/FooterBrandSection";
import { FooterLinksSection } from "./components/FooterLinksSection";
import styles from "./MainPageFooter.module.scss";

const MainPageFooter: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>
        <div className={styles.topSection}>
          <FooterBrandSection />
          <FooterLinksSection />
        </div>

        <div className={styles.divider} />

        <FooterBottomSection />
      </div>
    </footer>
  );
};

export default MainPageFooter;
