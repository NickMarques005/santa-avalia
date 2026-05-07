import { useState, useMemo } from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./InitialEvaluationsPage.module.scss";
import {
  EvaluationStatus,
  FormattedEvaluation,
} from "@/shared/types/features/evaluation/evaluation.types";
import { mockLatestEvaluations } from "@/shared/mocks/latestEvaluationMockData";
import { evaluationStatusFilterOptions } from "@/shared/constants/options/filter/evaluation/evaluationStatusFilter.options";
import { useEvaluationControls } from "./hooks/useEvaluationControls";
import { useEvaluationOptionsMenu } from "./hooks/useEvaluationOptionsMenu";
import InitialEvaluationHeader from "./components/InitialEvaluationHeader";
import InitialEvaluationControls from "./components/InitialEvaluationControls";
import LatestEvaluationGrid from "./components/LatestEvaluationGrid";

const InitialEvaluationsPage: React.FC = () => {
  const controls = useEvaluationControls({ sort: "recent", period: "any" });
  const [selectedFilter, setSelectedFilter] = useState<
    EvaluationStatus | "all"
  >("all");
  const [isLoading] = useState(false);
  const { isMenuOpen, handleToggleMenu } = useEvaluationOptionsMenu();

  const filterOptions = useMemo(() => evaluationStatusFilterOptions, []);

  const filteredEvaluations = useMemo(() => {
    const all = [...mockLatestEvaluations];
    if (selectedFilter === "all") {
      return all;
    }
    return all.filter((e) => e.status === selectedFilter);
  }, [selectedFilter]);

  const handleSelectEvaluation = (evaluation: FormattedEvaluation) => {
    console.log("Selecionar avaliação:", evaluation);
  };

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.evaluationContainer}>
          <InitialEvaluationHeader
            title="Avaliações"
            subtitle="Gerencie e acompanhe as avaliações disponíveis"
            statValue={filteredEvaluations.length}
          />

          <div className={styles.contentBox}>
            <InitialEvaluationControls
              filterOptions={filterOptions}
              selectedFilter={selectedFilter}
              setSelectedFilter={
                setSelectedFilter as unknown as React.Dispatch<
                  React.SetStateAction<string>
                >
              }
              controls={controls}
            />

            <LatestEvaluationGrid
              evaluations={filteredEvaluations}
              isLoading={isLoading}
              onSelectEvaluation={handleSelectEvaluation}
              handleToggleMenu={handleToggleMenu}
              isMenuOpen={isMenuOpen}
              filterType={selectedFilter}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InitialEvaluationsPage;
