import React from "react";
import { useNavigate } from "react-router-dom";
import { LuUsers, LuActivity, LuFolder } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";
import images from "@/shared/utils/ui/images/images";
import {
  getEventLivePath,
  getEventViewPath,
} from "@/shared/constants/paths/app/event/eventPaths";
import { LiveEventCompactCardProps } from "./types";
import styles from "./LiveEventCompactCard.module.scss";

const LiveEventCompactCard: React.FC<LiveEventCompactCardProps> = ({
  event,
  onNavigate,
  className,
}) => {
  const navigate = useNavigate();

  const handleView = () => {
    onNavigate?.();
    navigate(event.viewPath ?? getEventViewPath(event.id));
  };

  return (
    <article className={`${styles.card} ${className ?? ""}`}>
      <div
        className={`${styles.imageWrapper} ${!event.image ? styles.imageWrapperFallback : ""}`}
      >
        {/* Camada de crossfade do hover — fica sempre no DOM com opacity: 0,
        o :hover do .card só sobe a opacity dela (ver SCSS). Isso é o que
        torna a troca de gradiente suave; alterar "background" direto no
        elemento no :hover não anima, porque dois gradientes distintos não
        interpolam entre si. */}
        <div className={styles.imageWrapperHoverLayer} />

        {event.image ? (
          <>
            <img className={styles.image} src={event.image} alt={event.name} />
            <div className={styles.imageOverlay} />
          </>
        ) : (
          <>
            <div className={styles.causticsVignette} />
            <div className={styles.imagePlaceholder}>
              <img
                className={styles.placeholderIcon}
                src={images.event_images.logo.santaavalia_event_vector_icon}
                alt=""
              />
            </div>
          </>
        )}

        <div className={styles.badgeContainer}>
          <AppEventStatusBadge status={event.status} />
        </div>
      </div>

      <div className={styles.info}>
        <h4 className={styles.title} title={event.name}>
          {event.name}
        </h4>

        {event.description && (
          <p className={styles.description}>{event.description}</p>
        )}

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <LuUsers size={13} />
            {event.memberCount} {event.memberCount === 1 ? "membro" : "membros"}
          </span>

          {typeof event.activeCount === "number" && event.activeCount > 0 && (
            <span className={styles.metaItemActive}>
              <LuActivity size={13} />
              {event.activeCount} ativos agora
            </span>
          )}
        </div>

        {!!event.projects?.length && (
          <AvatarGroup
            members={event.projects}
            count={event.projectCount}
            variant="light"
            size={26}
            maxVisible={4}
            fallbackIcon={LuFolder}
            singleMemberLabel="projeto"
            multipleMembersLabel="projetos"
            labelClassName={styles.projectsLabel}
          />
        )}

        <div className={styles.footer}>
          {/* ButtonLink não repassa onClick (só to/href) — o wrapper pega o
          clique na fase de bubble pra fechar o popover antes de navegar. */}
          {event.canParticipate !== false && (
            <span className={styles.footerButton} onClick={onNavigate}>
              <ButtonLink
                to={getEventLivePath(event.id)}
                scheme="action"
                variant="caustics"
                size="sm"
                width="100%"
              >
                Participar
              </ButtonLink>
            </span>
          )}
          <Button
            variant="outline"
            scheme="neutral"
            size="sm"
            className={styles.footerButton}
            onClick={handleView}
          >
            Visualizar
          </Button>
        </div>
      </div>
    </article>
  );
};

export default LiveEventCompactCard;
