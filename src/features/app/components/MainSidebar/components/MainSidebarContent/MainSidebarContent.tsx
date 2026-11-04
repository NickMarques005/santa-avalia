import React from "react";
import styles from "./MainSidebarContent.module.scss";
import { useGetMyRecentEvents } from "@/features/events/services/useGetMyRecentEvents.api";
import { RecentEvent } from "./components/RecentParticipatedEventCard/types";
import RecentParticipatedEventList from "./components/RecentParticipatedEventList";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { FaArrowRight } from "react-icons/fa6";

const MainSidebarContent: React.FC = () => {
  const { data, isPending } = useGetMyRecentEvents();
  const events: RecentEvent[] = data ?? [];

  const title = "Eventos recentes";

  return (
    <div className={styles.contentArea}>
      <div className={styles.header}>
        <div className={styles.title}>{title}</div>
        <div className={styles.subtitle}>
          Acesso rápido aos eventos em que você editou ou entrou recentemente
        </div>
      </div>

      <div className={styles.listSection}>
        <RecentParticipatedEventList
          items={events}
          isLoading={isPending}
        />
      </div>

      <div className={styles.footer}>
        <ButtonLink
          to={CompleteDesktopPaths.WORKSPACE_MY_EVENTS}
          variant="glass"
          scheme="primary"
          radius="pill"
          className={styles.viewAllLink}
          aria-label="Ver meus eventos"
          width={"100%"}
        >
          <span className={styles.viewAllText}>Ver meus eventos </span>
          <FaArrowRight size={14} color="currentColor" />
        </ButtonLink>
      </div>
    </div>
  );
};
export default MainSidebarContent;
