import styles from "./HighlightsSection.module.scss";
import HighlightsHeader from "./components/HighlightsHeader/HighlightsHeader";
import IllustrationEventsContainer from "./components/IllustrationEventsContainer/IllustrationEventsContainer";
import HighlightsCards from "./components/HighlightsCards/HighlightsCards";

const HighlightsSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <HighlightsHeader />

        <div className={styles.visualStack}>
          <div className={styles.illustrationLayer}>
            <IllustrationEventsContainer />
          </div>

          <div className={styles.cardsLayer}>
            <HighlightsCards />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
