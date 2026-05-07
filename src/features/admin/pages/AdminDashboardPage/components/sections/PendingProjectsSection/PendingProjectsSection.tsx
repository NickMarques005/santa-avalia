import React from "react";
import { LuFolderOpen, LuArrowRight } from "react-icons/lu";
import styles from "./PendingProjectsSection.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminManageEventPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { usePendingProjectsBehavior } from "../../../hooks/usePendingProjectsBehavior";

const PendingProjectsSection: React.FC = () => {
  const { data, isLoading } = usePendingProjectsBehavior();

  const evaluatedTotal = data
    ? data.totalProjects - data.totalPending
    : 0;

  const firstEvent = data?.byEvent[0]?.eventName ?? "";
  const extraEvents = data ? data.byEvent.length - 1 : 0;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <LuFolderOpen size={20} />
        </div>
        <div className={styles.headerText}>
          <h3 className={styles.title}>Projetos Pendentes</h3>
          <p className={styles.subtitle}>Sem avaliação iniciada</p>
        </div>
      </div>

      <div className={styles.mainBlock}>
        <div className={styles.mainStat}>
          <span className={styles.mainValue}>
            {isLoading ? "—" : data?.totalPending}
          </span>
          <span className={styles.mainLabel}>
            de {isLoading ? "—" : data?.totalProjects} projetos
          </span>
        </div>

        {!isLoading && data && (
          <div className={styles.ratePill}>{data.pendingRate}% pendente</div>
        )}
      </div>

      <div className={styles.chartWrap}>
        {!isLoading && data && (
          <>
            <div className={styles.progressLabels}>
              <span>{evaluatedTotal} avaliados</span>
              <span>{data.totalPending} pendentes</span>
            </div>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFillEvaluated}
                style={{ width: `${100 - data.pendingRate}%` }}
              />
              <div
                className={styles.progressFillPending}
                style={{ width: `${data.pendingRate}%` }}
              />
            </div>
          </>
        )}
      </div>

      {!isLoading && data && (
        <div className={styles.eventTags}>
          <span className={styles.eventTag}>{firstEvent}</span>
          {extraEvents > 0 && (
            <span className={styles.eventTagExtra}>+{extraEvents}</span>
          )}
        </div>
      )}

      <div className={styles.cta}>
        <ButtonLink
          href={CompleteAdminManageEventPaths.ROOT}
          variant="ghost"
          scheme="white"
          size="sm"
        >
          Ver eventos
          <LuArrowRight size={12} />
        </ButtonLink>
      </div>
    </div>
  );
};

export default PendingProjectsSection;