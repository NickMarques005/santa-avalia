import React from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { formatDuration, intervalToDuration } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  LuArrowLeft,
  LuArrowRight,
  LuDownload,
  LuShare2,
} from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { formatEffectiveDateRangeParts } from "@/shared/utils/date/formatDate";
import {
  CompleteEventPaths,
  getEventViewPath,
} from "@/shared/constants/paths/app/event/eventPaths";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import type { PostEventActions } from "../../hooks/usePostEventActions";
import styles from "./PostEventHeader.module.scss";

interface PostEventHeaderProps {
  event: EventLiveData;
  actions: PostEventActions;
}

const formatEventDuration = (
  startAt?: string | null,
  endAt?: string | null,
): string | null => {
  if (!startAt || !endAt) return null;
  const duration = intervalToDuration({
    start: new Date(startAt),
    end: new Date(endAt),
  });
  return (
    formatDuration(duration, { locale: ptBR, format: ["days", "hours"] }) ||
    null
  );
};

const PostEventHeader: React.FC<PostEventHeaderProps> = ({
  event,
  actions,
}) => {
  // Mobile: as 3 ações viram só ícone (com aria-label) em vez de botões largos.
  const { isMobileLargeDown: iconOnly } = useResponsive();
  const status = getEventStatusDisplay(event.status);
  const range = formatEffectiveDateRangeParts(
    event.effectiveStartAt,
    event.effectiveEndAt,
  );
  const duration = formatEventDuration(
    event.effectiveStartAt,
    event.effectiveEndAt,
  );

  return (
    <header className={styles.header}>
      <div className={styles.main}>
        <nav className={styles.breadcrumb} aria-label="Navegação">
          <Link to={CompleteEventPaths.ROOT}>Eventos</Link>
          <span aria-hidden="true">/</span>
          <Link to={getEventViewPath(event.id)}>{event.name}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Pós-evento</span>
        </nav>

        <div className={styles.titleRow}>
          <h1 className={styles.title}>{event.name}</h1>
          <span className={clsx(styles.status, styles[status.tone])}>
            <status.icon size={13} aria-hidden="true" />
            Evento {status.label.toLowerCase()}
          </span>
        </div>

        {(range || duration) && (
          <p className={styles.dates}>
            {range && (
              <>
                <span>{range.start}</span>
                {!range.sameDay && (
                  <>
                    <LuArrowRight size={13} aria-hidden="true" />
                    <span>{range.end}</span>
                  </>
                )}
              </>
            )}
            {duration && (
              <span>
                <strong className={styles.duration}>{duration} </strong>no total
              </span>
            )}
          </p>
        )}
      </div>

      <div className={styles.aside}>
        <div className={styles.actions}>
          <Button
            scheme="neutral"
            variant="outline"
            leftIcon={LuArrowLeft}
            iconOnly={iconOnly}
            aria-label="Voltar ao evento"
            onClick={actions.backToEvent}
          >
            Voltar ao evento
          </Button>
          <span
            title={
              actions.canShare
                ? undefined
                : "Disponível depois que o resultado for divulgado."
            }
          >
            <Button
              scheme="neutral"
              variant="outline"
              leftIcon={LuShare2}
              iconOnly={iconOnly}
              aria-label="Compartilhar resultado"
              disabled={!actions.canShare}
              onClick={actions.shareResult}
            >
              Compartilhar resultado
            </Button>
          </span>
          {actions.canExport && (
            <Button
              scheme="primary"
              variant="filled"
              leftIcon={LuDownload}
              iconOnly={iconOnly}
              aria-label="Exportar"
              onClick={() => actions.openReport()}
            >
              Exportar
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default PostEventHeader;
