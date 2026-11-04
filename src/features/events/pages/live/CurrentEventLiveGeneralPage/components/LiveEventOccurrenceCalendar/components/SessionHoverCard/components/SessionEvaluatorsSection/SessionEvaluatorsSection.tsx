import React from "react";
import SnapCarousel from "@/shared/components/media/slider/SnapCarousel";
import type { CalendarSessionEvaluator } from "../../../../types";
import EvaluatorItem from "../EvaluatorItem/EvaluatorItem";
import SessionSection from "../SessionSection/SessionSection";

interface SessionEvaluatorsSectionProps {
  evaluators: CalendarSessionEvaluator[];
  isLoading: boolean;
}

const SessionEvaluatorsSection: React.FC<SessionEvaluatorsSectionProps> = ({
  evaluators,
  isLoading,
}) => (
  <SessionSection
    isLoading={isLoading}
    isEmpty={evaluators.length === 0}
    emptyTitle="Avaliadores (0)"
    emptyContent="Nenhum avaliador designado"
  >
    <SnapCarousel
      label="Avaliadores da sessão"
      title={`Avaliadores (${evaluators.length})`}
      perView={3}
    >
      {evaluators.map((evaluator) => (
        <EvaluatorItem key={evaluator.userId} evaluator={evaluator} />
      ))}
    </SnapCarousel>
  </SessionSection>
);

export default SessionEvaluatorsSection;
