import React from "react";
import { LuUsers } from "react-icons/lu";
import ExternalEvaluatorBadge from "@/features/external-evaluation/components/ExternalEvaluatorBadge";
import type { PresentationProjectResult } from "@/features/presentations/types/presentation.types";
import styles from "./ProjectRanking.module.scss";

type RankingProjectMetaProps = Pick<PresentationProjectResult, "evaluatorCount" | "externalEvaluatorCount" | "passed">;

// Linha de apoio do nome: quantos avaliaram, se algum foi externo e a situação pela nota de corte (quando houver).
const RankingProjectMeta: React.FC<RankingProjectMetaProps> = ({ evaluatorCount, externalEvaluatorCount, passed }) => {
  const hasCount = typeof evaluatorCount === "number" && evaluatorCount > 0;
  const hasExternal = (externalEvaluatorCount ?? 0) > 0;
  if (!hasCount && !hasExternal && passed == null) return null;

  return (
    <span className={styles.meta}>
      {hasCount && (
        <span className={styles.metaItem}>
          <LuUsers aria-hidden="true" />
          {evaluatorCount} {evaluatorCount === 1 ? "avaliador" : "avaliadores"}
        </span>
      )}
      {hasExternal && <ExternalEvaluatorBadge />}
      {passed != null && (
        <span className={styles.situation} data-passed={String(passed)}>
          {passed ? "Aprovado" : "Reprovado"}
        </span>
      )}
    </span>
  );
};

export default RankingProjectMeta;
