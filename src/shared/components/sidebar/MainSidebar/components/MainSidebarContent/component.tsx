// MainSidebarContent.tsx - Versão corrigida
import React, { useEffect, useState } from "react";
import styles from "./MainSidebarContent.module.scss";
import { RecentEvent } from "./components/RecentParticipatedEventCard/types";
import RecentParticipatedEventList from "./components/RecentParticipatedEventList";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import BaseLink from "@/shared/components/toggle/link/BaseLink";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const MOCK_EVENTS: RecentEvent[] = [
  {
    id: "evt-01",
    name: "Colóquio de Design",
    slug: "coloquio-design",
    imageUrl: null,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2h
  },
  {
    id: "evt-02",
    name: "Semana de Inovação",
    slug: "semana-inovacao",
    imageUrl: null,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1d
  },
  {
    id: "evt-03",
    name: "Seminário de IA",
    slug: "seminario-ia",
    imageUrl: null,
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30m
  },
  {
    id: "evt-04",
    name: "Hackathon Regional",
    slug: "hackathon-regional",
    imageUrl: null,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5h
  },
  {
    id: "evt-05",
    name: "Roda de Conversa: Educação",
    slug: "roda-educacao",
    imageUrl: null,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2d
  },
  {
    id: "evt-06",
    name: "Workshop de React",
    slug: "workshop-react",
    imageUrl: null,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3d
  },
  {
    id: "evt-07",
    name: "Mesa Redonda: Sustentabilidade",
    slug: "mesa-sustentabilidade",
    imageUrl: null,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(), // 4d
  }
];

const MainSidebarContent: React.FC = () => {
  const [events, setEvents] = useState<RecentEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const { hardNavigateToEventView } = useEventNavigation();

  // simula fetch
  useEffect(() => {
    setLoading(true);
    const t = window.setTimeout(() => {
      // ordenar por updatedAt desc
      const sorted = [...MOCK_EVENTS].sort((a, b) => {
        const at = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const bt = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return bt - at;
      });
      setEvents(sorted);
      setLoading(false);
    }, 700);
    return () => window.clearTimeout(t);
  }, []);

  const handleCardAction = (action: string, event: RecentEvent) => {
    // por enquanto só loga — você conecta navegação/ações reais aqui
    console.log("[MainSidebar] card action:", action, event);
  };

  const title = "Eventos recentes";

  return (
    <div className={styles.contentArea}>
      <div className={styles.header}>
        <div className={styles.title}>{title}</div>
        <div className={styles.subtitle}>Acesso rápido aos eventos que você participou</div>
      </div>

      <div className={styles.listSection}>
        <RecentParticipatedEventList
          items={events}
          onCardAction={handleCardAction}
          isLoading={loading}
          onNavigateToEvent={hardNavigateToEventView}
        />
      </div>

      <div className={styles.footer}>
        <BaseLink
          to={CompleteDesktopPaths.WORKSPACE_MY_EVENTS}
          variant="default"
          radius="rounded"
          className={styles.viewAllLink}
          aria-label="Ver meus eventos"
        >
          <span className={styles.viewAllText}>Ver meus eventos</span>
          <BaseIcon name="FaArrowRight" size={14} color="currentColor" />
        </BaseLink>
      </div>
    </div>
  );
};

export default MainSidebarContent;