import { Link } from "react-router-dom";
import styles from "./HelpHero.module.scss";
import images from "@/shared/utils/ui/images/images";
import BaseForm from "@/shared/components/form/BaseForm";
import { QUICK_TOPICS_OPTIONS } from "@/features/help/constants/helpQuickTopics.options";
import HighlightedSearchInput from "@/shared/components/controls/input/HighlightedSearchInput";
import useHelpSearch from "../../hooks/useHelpSearch";

const HERO_BG_IMAGE =
  images.help_center_images.illustrations.help_center_hero_background_illustration;

const HelpHero = () => {
  const { query, setQuery, handleSearch } = useHelpSearch();

  return (
    <section className={styles.hero}>
      {/* Imagem de fundo com mask de transição */}
      <div
        className={styles.heroBgImage}
        style={{ backgroundImage: `url(${HERO_BG_IMAGE})` }}
        aria-hidden="true"
      />

      {/* Overlay escurecedor */}
      <div className={styles.heroOverlay} aria-hidden="true" />

      <div className={styles.inner}>
        <span className={styles.eyebrow}>Central de Ajuda</span>
        <h1 className={styles.title}>Como podemos ajudar?</h1>
        <p className={styles.subtitle}>
          Encontre respostas rápidas, explore a documentação ou entre em contato
          com nosso suporte.
        </p>

        <BaseForm className={styles.searchForm} onSubmit={() => handleSearch()}>
          <HighlightedSearchInput
            value={query}
            onChange={setQuery}
            onSearch={handleSearch}
            placeholder="Pesquise por dúvidas, recursos ou tópicos..."
            buttonLabel="Pesquisar"
            variant="glass"
            inputSize="lg"
            buttonType="submit"
          />
        </BaseForm>

        <div className={styles.quickLinks}>
          <span className={styles.quickLabel}>Tópicos frequentes:</span>
          {QUICK_TOPICS_OPTIONS.map((topic) => (
            <Link
              key={topic.label}
              to={topic.href}
              className={styles.quickChip}
            >
              {topic.label}
            </Link>
          ))}
        </div>
      </div>

      <div className={styles.bgDecor} aria-hidden="true">
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>
    </section>
  );
};

export default HelpHero;
