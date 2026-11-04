import React from "react";
import { LuArrowRight } from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";
import useDesktopNavigation from "@/shared/hooks/navigation/nav-types/useDesktopNavigation";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import styles from "./MyCurrentEvaluationsSection.module.scss";

// "Nunca teve avaliação": faixa horizontal (ilustração · texto · ações) — sem KPIs e sem painel, e sem ocupar a altura
// de um empty state centralizado.
const EmptySectionState: React.FC = () => {
  const { navigateToWorkspaceMyEvents } = useDesktopNavigation();
  const { navigateToEvents } = useMainNavigation();

  return (
    <section className={styles.empty}>
      <img
        className={styles.emptyImage}
        src={images.evaluation_images.illustrations.my_evaluations_empty_illustration || images.state_images.illustrations.small_document_empty}
        alt=""
        loading="lazy"
      />
      <div className={styles.emptyText}>
        <h2>Nenhuma avaliação por aqui ainda</h2>
        <p>Quando um organizador designar você a um formulário, suas avaliações aparecem aqui.</p>
      </div>
      <div className={styles.emptyActions}>
        <button type="button" className={styles.ctaPrimary} onClick={() => navigateToWorkspaceMyEvents()}>
          Ver meus eventos <LuArrowRight aria-hidden="true" />
        </button>
        <button type="button" className={styles.ctaOutlined} onClick={() => navigateToEvents()}>
          Explorar eventos
        </button>
      </div>
    </section>
  );
};

export default EmptySectionState;
