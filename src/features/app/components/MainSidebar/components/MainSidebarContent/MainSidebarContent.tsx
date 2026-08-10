// MainSidebarContent.tsx - Versão corrigida
import React, { useEffect, useState } from "react";
import styles from "./MainSidebarContent.module.scss";
import { RecentEvent } from "./components/RecentParticipatedEventCard/types";
import RecentParticipatedEventList from "./components/RecentParticipatedEventList";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { FaArrowRight } from "react-icons/fa6";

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
  },
];

const MainSidebarContent: React.FC = () => {
  const [events, setEvents] = useState<RecentEvent[]>([]);
  const [loading, setLoading] = useState(true);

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
        <div className={styles.subtitle}>
          Acesso rápido aos eventos que você participou
        </div>
      </div>

      <div className={styles.listSection}>
        <RecentParticipatedEventList
          items={events}
          onCardAction={handleCardAction}
          isLoading={loading}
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
