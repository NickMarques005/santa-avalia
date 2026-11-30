import { useRef, useState } from "react";
import { MotionConfig, useInView } from "framer-motion";
import styles from "./PlatformSections.module.scss";
import { ShowcaseTabId } from "../../constants/previewSlots";
import PlatformShowcaseSection from "../PlatformShowcaseSection";
import WorkflowSection from "../WorkflowSection";
import FormsSection from "../FormsSection";
import GoogleFormsSection from "../GoogleFormsSection";

const SECTION_IDS = {
  showcase: "plataforma",
  workflow: "fluxo",
  forms: "formularios",
  googleForms: "google-forms",
};

// Seções abaixo do hero: Showcase, Fluxo, Formulários e Google Forms
// A aba do Showcase fica aqui porque os links do Fluxo também a trocam
const PlatformSections = () => {
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTabId>("evaluations");
  const sectionsRef = useRef<HTMLDivElement>(null);
  // A respiração das luzes só roda com o trecho na tela
  const isVisible = useInView(sectionsRef);

  return (
    // reducedMotion="user" desliga os transforms do framer para quem pede menos movimento
    <MotionConfig reducedMotion="user">
      <div
        ref={sectionsRef}
        className={`${styles.sections} ${isVisible ? styles.breathing : ""}`}
      >
        <div className={styles.showcaseZone}>
          <PlatformShowcaseSection
            id={SECTION_IDS.showcase}
            activeTab={showcaseTab}
            onTabChange={setShowcaseTab}
          />
        </div>

        <div className={styles.workflowZone}>
          <WorkflowSection
            id={SECTION_IDS.workflow}
            showcaseSectionId={SECTION_IDS.showcase}
            formsSectionId={SECTION_IDS.forms}
            onOpenShowcaseTab={setShowcaseTab}
          />
        </div>

        <div className={styles.formsGroup}>
          <FormsSection id={SECTION_IDS.forms} />
          <div className={styles.dividerWrap}>
            <hr className={styles.divider} />
          </div>
          <GoogleFormsSection id={SECTION_IDS.googleForms} />
        </div>
      </div>
    </MotionConfig>
  );
};

export default PlatformSections;
