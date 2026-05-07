
import HelpCategoryCards from "./components/HelpCategoryCards";
import HelpContactBanner from "./components/HelpContactBanner";
import HelpHero from "./components/HelpHero";
import styles from "./HelpCenterPage.module.scss";

const HelpCenterPage = () => {
  return (
    <div className={styles.page}>
      <HelpHero />
      <main className={styles.content}>
        <HelpCategoryCards />
        <HelpContactBanner />
      </main>
    </div>
  );
};

export default HelpCenterPage;