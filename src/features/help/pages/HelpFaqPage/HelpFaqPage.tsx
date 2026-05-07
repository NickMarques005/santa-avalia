import styles from "./HelpFaqPage.module.scss";
import { HELP_CENTER_FAQ_SECTIONS } from "../../constants/helpFaq.sections";
import FaqFilter from "./components/FaqFilter";
import FaqAccordion from "./components/FaqAccordion";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import useHelpFaqSections from "./hooks/useHelpFaqSections";
import useHelpFaqQuery from "./hooks/useHelpFaqQuery";
import { LuArrowLeft } from "react-icons/lu";

const HelpFaqPage = () => {
  const { searchQuery, setSearchQuery } = useHelpFaqQuery();
  const {
    activeCategory,
    setActiveCategory,
    categories,
    filtered,
    hasResults,
    reset,
  } = useHelpFaqSections({
    items: HELP_CENTER_FAQ_SECTIONS,
    searchQuery,
  });

  const handleReset = () => {
    reset();
    setSearchQuery("");
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <TextLink
          to={CompleteHelpPaths.ROOT}
          variant="muted"
          size="md"
          underline="hover"
          iconLeft={<LuArrowLeft color="currentColor" size={15} />}
          className={styles.backLink}
        >
          Central de Ajuda
        </TextLink>

        <div className={styles.pageHeader}>
          <div className={styles.headerLeft}>
            <span className={styles.eyebrow}>Suporte</span>
            <h1 className={styles.title}>Perguntas frequentes</h1>
            <p className={styles.subtitle}>
              Respostas rápidas para as dúvidas mais comuns. Não encontrou?{" "}
              <TextLink
                to={CompleteHelpPaths.CONTACT}
                variant="red"
                className={styles.contactLink}
              >
                Entre em contato
              </TextLink>
              .
            </p>
          </div>

          <div className={styles.searchBox}>
            <SearchDynamicInputField
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Filtrar perguntas..."
              variant="outlined"
              inputSize="md"
            />
          </div>
        </div>

        <div className={styles.mobileFilterWrapper}>
          <FaqFilter
            categories={categories}
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <FaqFilter
              categories={categories}
              active={activeCategory}
              onChange={setActiveCategory}
            />
          </aside>

          <div className={styles.main}>
            {!hasResults ? (
              <div className={styles.empty}>
                <p>Nenhuma pergunta encontrada para os filtros aplicados.</p>
                <button className={styles.resetBtn} onClick={handleReset}>
                  Limpar filtros
                </button>
              </div>
            ) : (
              <FaqAccordion items={filtered} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpFaqPage;
