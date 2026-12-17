import React from "react";
import clsx from "clsx";
import { LuCircleCheck, LuEyeOff, LuFolder, LuLock } from "react-icons/lu";
import { AWARD_ICONS } from "@/features/awards/constants/awardIcons";
import { formatAwardScore } from "@/features/awards/helpers/awardScore";
import type { ResultPreviewIllustrationProps } from "./types";
import styles from "./ResultPreviewIllustration.module.scss";

/** Mínimo de linhas: faltando projetos com nota, completa com placeholder. */
const MIN_PROJECT_ROWS = 3;
const RibbonIcon = AWARD_ICONS.ribbon.icon;

// Prévia decorativa da página pública de resultados (a informação real está no resto da página).
// Tamanhos fluidos com teto (clamp + cqi); quantas linhas aparecem depende da altura disponível (corte com fade).
const ResultPreviewIllustration: React.FC<ResultPreviewIllustrationProps> = ({
  eventName,
  status,
  audience,
  gradesPublic,
  maxScore,
  projects,
  awards,
}) => {
  const isManagement = audience === "management";
  // Divulgado sem nota pública: a gestão continua vendo as notas aqui, mas o público não.
  const gradesPrivateTag = isManagement && status === "published" && !gradesPublic && projects.length > 0;
  const placeholderRows = Math.max(0, MIN_PROJECT_ROWS - projects.length);
  const award = awards[0];
  const AwardIconComponent = award ? AWARD_ICONS[award.icon]?.icon ?? RibbonIcon : RibbonIcon;

  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.panel}>
        <header className={styles.banner}>
          <div className={styles.bannerTitles}>
            <span className={styles.eventName}>{eventName}</span>
            <span className={styles.bannerSubtitle}>Resultados</span>
          </div>
          {status === "published" ? (
            <span className={clsx(styles.pill, styles.pillPublished)}>
              <LuCircleCheck size={13} />
              Publicado
            </span>
          ) : !isManagement ? (
            <span className={styles.pill}>
              <LuLock size={12} />
              Aguardando divulgação
            </span>
          ) : (
            <span className={styles.pill}>
              <LuEyeOff size={13} className={styles.wideOnly} />
              <LuLock size={12} className={styles.narrowOnly} />
              Prévia
              <span className={clsx(styles.pillDivider, styles.wideOnly)} />
              <LuLock size={12} className={styles.wideOnly} />
              <small className={styles.wideOnly}>só a gestão vê</small>
            </span>
          )}
        </header>

        <div className={styles.body}>
          <span className={styles.sectionTitle}>
            Notas consolidadas
            {gradesPrivateTag && (
              <span className={styles.sectionTag}>
                <LuLock size={10} />
                só a gestão vê
              </span>
            )}
          </span>
          <ul className={styles.rows}>
            {projects.map((project, index) => (
              <li key={project.id} className={styles.row} style={{ "--i": index } as React.CSSProperties}>
                <span className={styles.folder}>
                  <LuFolder size={14} />
                </span>
                <span className={styles.projectName}>{project.name}</span>
                <span className={styles.track}>
                  <span
                    className={styles.fill}
                    style={{ "--value": Math.min(1, Math.max(0, project.score / maxScore)) } as React.CSSProperties}
                  />
                </span>
                <span className={styles.value}>{formatAwardScore(project.score)}</span>
              </li>
            ))}
            {Array.from({ length: placeholderRows }, (_, index) => (
              <li
                key={`placeholder-${index}`}
                className={clsx(styles.row, styles.rowPlaceholder)}
                style={{ "--i": projects.length + index } as React.CSSProperties}
              >
                <span className={styles.folder}>
                  <LuFolder size={14} />
                </span>
                <span className={styles.nameSkeleton} />
                <span className={styles.track} />
                <span className={styles.value}>{isManagement ? "Sem nota" : "—"}</span>
              </li>
            ))}
          </ul>

          <div className={styles.awardSection}>
            <span className={styles.sectionTitle}>Premiação</span>
            {award ? (
              <div className={styles.award}>
                <span className={styles.awardIcon}>
                  <AwardIconComponent size={26} />
                </span>
                <span className={styles.awardDivider} />
                <span className={styles.awardTexts}>
                  <span className={styles.awardName}>{award.name}</span>
                  <span className={styles.awardProject}>{award.projectName}</span>
                  {award.disciplineName && <span className={styles.awardDiscipline}>{award.disciplineName}</span>}
                </span>
              </div>
            ) : (
              <div className={clsx(styles.award, styles.awardPlaceholder)}>
                <span className={styles.awardIcon}>
                  <RibbonIcon size={26} />
                </span>
                <span className={styles.awardDivider} />
                <span className={styles.awardEmpty}>Nenhuma premiação definida</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPreviewIllustration;
