import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { MyEvaluationsSection as Section, MyEvaluationsSectionItem } from "@/features/evaluations/types/my-evaluations-section.types";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import useNow from "@/shared/hooks/time/now/useNow";
import LiveSectionState from "./LiveSectionState";
import UpcomingSectionState from "./UpcomingSectionState";
import DoneSectionState from "./DoneSectionState";
import EmptySectionState from "./EmptySectionState";
import styles from "./MyCurrentEvaluationsSection.module.scss";

interface MyCurrentEvaluationsSectionProps {
  // `null` enquanto a primeira carga não chegou (ou deu erro) — a seção some em vez de piscar um estado errado.
  section: Section | null;
  onShowStatus: (status: EvaluationStatus) => void;
}

// Topo de "Minhas Avaliações": o servidor decide o estado (live > upcoming > done > empty); aqui só se desenha.
const MyCurrentEvaluationsSection: React.FC<MyCurrentEvaluationsSectionProps> = ({ section, onShowStatus }) => {
  const { navigateToMakeEvaluation, navigateToViewEvaluation } = useEvaluationNavigation();
  const now = useNow(30_000);
  if (!section) return null;

  const stateProps = {
    section,
    now,
    onShowStatus,
    onOpenEvaluation: (item: MyEvaluationsSectionItem) => navigateToMakeEvaluation(item.id),
    onViewResponse: (item: MyEvaluationsSectionItem) => navigateToViewEvaluation(item.id),
  };

  return (
    <div className={styles.root}>
      {/* Fade curto na troca de estado (ex.: done → live quando começa outro evento) para não parecer bug. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={section.state}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {section.state === "live" && <LiveSectionState {...stateProps} />}
          {section.state === "upcoming" && <UpcomingSectionState {...stateProps} />}
          {section.state === "done" && <DoneSectionState {...stateProps} />}
          {section.state === "empty" && <EmptySectionState />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default MyCurrentEvaluationsSection;
