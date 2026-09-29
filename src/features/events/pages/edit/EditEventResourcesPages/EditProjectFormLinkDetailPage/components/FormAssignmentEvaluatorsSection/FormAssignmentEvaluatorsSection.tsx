import React, { useMemo, useState } from "react";
import { LuUsers } from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import BaseList from "@/shared/components/display/list/BaseList";
import { formatScheduledDateTime } from "@/shared/utils/date/formatDate";
import type { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";
import styles from "./FormAssignmentEvaluatorsSection.module.scss";

const EVALUATORS_PAGE_SIZE = 6;

interface FormAssignmentEvaluatorsSectionProps {
  evaluators: FormAssignedEvaluator[];
}

const FormAssignmentEvaluatorsSection: React.FC<FormAssignmentEvaluatorsSectionProps> = ({
  evaluators,
}) => {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(evaluators.length / EVALUATORS_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedEvaluators = useMemo(
    () =>
      evaluators.slice(
        (safePage - 1) * EVALUATORS_PAGE_SIZE,
        safePage * EVALUATORS_PAGE_SIZE,
      ),
    [evaluators, safePage],
  );

  return (
    <ContentSection
      title="Avaliadores designados"
      groupIcon={LuUsers}
      headerSmallContent={
        evaluators.length > 0 ? (
          <span className={styles.evaluatorsCount}>{evaluators.length}</span>
        ) : undefined
      }
    >
      <BaseList
        items={pagedEvaluators}
        isEmpty={evaluators.length === 0}
        emptyComponent={
          <span className={styles.noEvaluators}>Nenhum avaliador designado ainda.</span>
        }
        gap={8}
        usePagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setPage}
        paginationSize="sm"
        renderItem={(evaluator) => (
          <div className={styles.evaluatorRow}>
            <AvatarWrap
              src={evaluator.avatarUrl}
              alt={evaluator.name}
              icon={FaUser}
              shape="circle"
              size={32}
            />
            <div className={styles.evaluatorInfo}>
              <span className={styles.evaluatorName}>{evaluator.name}</span>
              <span className={styles.evaluatorSchedule}>
                {evaluator.scheduledAt
                  ? formatScheduledDateTime(evaluator.scheduledAt)
                  : "Sem horário definido"}
              </span>
            </div>
          </div>
        )}
      />
    </ContentSection>
  );
};

export default FormAssignmentEvaluatorsSection;
