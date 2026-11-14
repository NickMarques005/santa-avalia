import React, { useMemo } from "react";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import LiveEventsCompactContent from "@/features/events/components/LiveEventsCompactContent";
import usePublicLiveEvents from "@/features/events/services/public/usePublicLiveEvents.api";
import { useLiveEvents } from "@/app/contexts/global/app/event/LiveEventsContext";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import MainPaths from "@/shared/constants/paths/mainPaths";
import type { LiveEventCompactItem } from "@/features/events/types/live-event.types";
import styles from "./PublicLiveEventsButton.module.scss";
import { TbCalendarStar } from "react-icons/tb";

/**
 * Botão do header público que lista os eventos em andamento. Visitante e logado veem a mesma lista
 * (a API pública já filtra por visibilidade); "Participar" só aparece para quem é membro do evento
 * — a fonte de "membro" é o LiveEventsContext, que só carrega eventos do próprio usuário.
 */
const PublicLiveEventsButton: React.FC = () => {
  const { data: publicEvents } = usePublicLiveEvents();
  const { liveEvents } = useLiveEvents();
  const { isOpen, toggle, close, triggerRef } = useGenericToggle(
    false,
    "public-live-events-button",
  );

  const events = useMemo<LiveEventCompactItem[]>(() => {
    const memberIds = new Set(liveEvents.map((event) => event.id));
    return (publicEvents ?? []).map((event) => ({
      id: event.id,
      slug: event.slug,
      name: event.name,
      status: "in_progress",
      description: event.shortDescription ?? undefined,
      image: event.imageUrl ?? undefined,
      endsAt: event.endDate ?? undefined,
      memberCount: event.memberCount,
      projects: event.projectsPreview.map((project) => ({
        id: project.id,
        name: project.name,
        avatar: project.avatarUrl ?? undefined,
      })),
      projectCount: event.projectCount,
      canParticipate: memberIds.has(event.id),
      viewPath: `${MainPaths.EVENTS}/${event.slug}`,
    }));
  }, [publicEvents, liveEvents]);

  if (events.length === 0) return null;

  return (
    <>
      <span className={styles.wrapper}>
        <button
          type="button"
          ref={triggerRef as React.RefObject<HTMLButtonElement>}
          className={styles.button}
          onClick={toggle}
          title="Eventos em andamento"
          aria-label={`Eventos em andamento (${events.length})`}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          <TbCalendarStar size={22} aria-hidden />
        </button>
        <span className={styles.dot} aria-hidden="true" />
      </span>

      <BasePopover
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        placement="bottom-end"
        maxWidth={336}
        className={styles.popover}
      >
        <LiveEventsCompactContent
          events={events}
          onNavigate={close}
          allEventsPath={MainPaths.EVENTS}
        />
      </BasePopover>
    </>
  );
};

export default PublicLiveEventsButton;
