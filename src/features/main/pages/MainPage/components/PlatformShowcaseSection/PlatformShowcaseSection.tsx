import { CSSProperties, KeyboardEvent, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import styles from "./PlatformShowcaseSection.module.scss";
import { PlatformShowcaseSectionProps } from "./types";
import { SHOWCASE_TABS } from "./constants/showcaseTabs";
import { SHOWCASE_SCENES } from "./constants/showcaseScenes";
import ShowcaseIllustration from "./components/ShowcaseIllustration";
import SectionTitle from "../SectionTitle";
import { useReveal } from "../../hooks/useReveal";

const PANEL_ID = "platform-showcase-panel";
const tabId = (id: string) => `platform-showcase-tab-${id}`;

// Teclas do tablist: setas andam em círculo, Home/End vão às pontas
const KEY_STEPS: Record<string, (index: number, total: number) => number> = {
  ArrowRight: (i) => i + 1,
  ArrowLeft: (i) => i - 1,
  Home: () => 0,
  End: (_, total) => total - 1,
};

const PlatformShowcaseSection = ({ id, activeTab, onTabChange }: PlatformShowcaseSectionProps) => {
  const reveal = useReveal();
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = SHOWCASE_TABS.length;
  const activeIndex = Math.max(0, SHOWCASE_TABS.findIndex((tab) => tab.id === activeTab));
  const active = SHOWCASE_TABS[activeIndex];

  const selectIndex = (index: number, focus = false) => {
    const next = (index + total) % total;
    onTabChange(SHOWCASE_TABS[next].id);
    if (focus) tabRefs.current[next]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = KEY_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    selectIndex(step(activeIndex, total), true);
  };

  // No mobile a barra rola na horizontal: centraliza a aba ativa sem mexer no scroll da página
  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[activeIndex];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [activeIndex]);

  return (
    <section {...reveal} id={id} className={styles.section} aria-labelledby="platform-showcase-title">
      <div className={styles.shell}>
        <div className={styles.header}>
          <SectionTitle
            id="platform-showcase-title"
            lead="Sua avaliação acadêmica,"
            highlight="simplificada."
            align="center"
            className={styles.title}
          />

          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.arrowButton}
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label="Aba anterior"
              aria-controls={PANEL_ID}
            >
              <LuArrowLeft aria-hidden />
            </button>
            <button
              type="button"
              className={styles.arrowButton}
              onClick={() => selectIndex(activeIndex + 1)}
              aria-label="Próxima aba"
              aria-controls={PANEL_ID}
            >
              <LuArrowRight aria-hidden />
            </button>
          </div>
        </div>

        <div className={styles.tabsTrack}>
          <div
            ref={listRef}
            className={styles.tabList}
            role="tablist"
            aria-label="Áreas da plataforma"
            onKeyDown={handleKeyDown}
          >
            {SHOWCASE_TABS.map((tab, index) => {
              const isActive = tab.id === active.id;
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(tab.id)}
                  aria-selected={isActive}
                  aria-controls={PANEL_ID}
                  tabIndex={isActive ? 0 : -1}
                  className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                  style={{ "--i": index } as CSSProperties}
                  onClick={() => selectIndex(index)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="platform-showcase-indicator"
                      className={styles.tabIndicator}
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      aria-hidden
                    />
                  )}
                  <Icon className={styles.tabIcon} aria-hidden />
                  <span className={styles.tabLabel}>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={PANEL_ID}
          className={styles.panel}
          role="tabpanel"
          aria-labelledby={tabId(active.id)}
        >
          {/* Todos os recursos ficam empilhados na mesma célula e só o ativo
              aparece: a altura é sempre a do maior, sem pular ao trocar */}
          {SHOWCASE_TABS.map((tab) => {
            const isActive = tab.id === active.id;
            const Scene = SHOWCASE_SCENES[tab.id];

            return (
              <div
                key={tab.id}
                className={`${styles.panelContent} ${isActive ? styles.panelContentActive : ""}`}
                aria-hidden={!isActive}
                inert={!isActive}
              >
                <div className={styles.textCol}>
                  <h3 className={styles.panelTitle}>{tab.label}</h3>
                  <p className={styles.panelText}>{tab.description}</p>
                  <Link to={tab.cta.to} className={styles.cta}>
                    {tab.cta.label}
                    <LuArrowRight aria-hidden />
                  </Link>
                </div>

                <div className={styles.slotCol}>
                  <ShowcaseIllustration active={isActive}>
                    <Scene />
                  </ShowcaseIllustration>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PlatformShowcaseSection;
