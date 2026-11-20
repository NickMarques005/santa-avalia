import React from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { LuChevronRight } from "react-icons/lu";
import { FaPersonChalkboard } from "react-icons/fa6";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getPresentationStatusDisplay } from "@/features/presentations/helpers/presentationStatusDisplay";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { formatCount } from "@/shared/utils/string/pluralize";
import { getPresentationActionPath, PRESENTATION_ACTION_CONFIG } from "../../constants/presentationActions.config";
import type { HomePresentationAction, HomeRecentPresentation } from "../../types";
import styles from "./PresentationListRows.module.scss";

// A linha inteira é o link; o "verbo" à direita é só a pista visual da ação.

export const PresentationActionRow: React.FC<{ action: HomePresentationAction }> = ({ action }) => {
  const config = PRESENTATION_ACTION_CONFIG[action.kind];
  const Icon = config.icon;
  const title = config.title(action.count);

  return (
    <li>
      <Link
        to={getPresentationActionPath(action)}
        className={styles.row}
        aria-label={`${title} — ${action.presentationName}. ${config.verb}`}
      >
        <span className={clsx(styles.iconTile, styles[`tone-${config.tone}`])} aria-hidden>
          <Icon size={16} />
        </span>
        <span className={styles.text}>
          <span className={styles.primary}>{title}</span>
          <span className={styles.secondary}>{action.presentationName}</span>
        </span>
        <span className={clsx(styles.verb, styles[`verb-${config.tone}`])} aria-hidden>
          {config.verb}
          <LuChevronRight size={14} />
        </span>
      </Link>
    </li>
  );
};

export const RecentPresentationRow: React.FC<{ presentation: HomeRecentPresentation }> = ({ presentation }) => {
  const status = getPresentationStatusDisplay(presentation);
  const date = presentation.period?.startDate ? formatDateBR(presentation.period.startDate) : null;
  const to = presentationPath(presentation.id, presentation.resultsAvailable ? "resultados" : "geral");

  return (
    <li>
      <Link to={to} className={styles.row}>
        <span className={styles.thumb} aria-hidden>
          {presentation.image ? <img src={presentation.image} alt="" /> : <FaPersonChalkboard size={16} />}
        </span>
        <span className={styles.text}>
          <span className={styles.primary}>{presentation.name}</span>
          <span className={styles.secondary}>
            {[date, formatCount(presentation.projectCount, "projeto", "projetos")].filter(Boolean).join(" · ")}
          </span>
        </span>
        <span className={styles.trailing}>
          <EventResourceStatusBadge label={status.label} icon={status.icon} variant={status.variant} />
          <span className={styles.trailingLink} aria-hidden>
            {presentation.resultsAvailable ? "Resultados" : "Abrir"}
            <LuChevronRight size={14} />
          </span>
        </span>
      </Link>
    </li>
  );
};
