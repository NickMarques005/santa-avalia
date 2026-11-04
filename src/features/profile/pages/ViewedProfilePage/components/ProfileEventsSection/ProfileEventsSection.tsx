import React, { useMemo, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseTabBar from "@/shared/components/navigation/tab/BaseTabsBar";
import type { TabOption } from "@/shared/types/components/tab.types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import images from "@/shared/utils/ui/images/images";
import { useHorizontalSlider } from "@/shared/hooks/ui/useHorizontalSlider";
import { useGetProfileEvents } from "@/features/profile/services/useProfileQueries.api";
import ProfileEventCard from "../ProfileEventCard";
import styles from "./ProfileEventsSection.module.scss";

const EVENTS_LIMIT = 24;
const SKELETON_COUNT = 3;

type RoleFilter = "all" | "organizer" | "member";

const ProfileEventsSection: React.FC<{ username: string; isOwner: boolean }> = ({ username, isOwner }) => {
  const query = useGetProfileEvents({ username, page: 1, limit: EVENTS_LIMIT, enabled: true });
  const allEvents = query.data?.data ?? [];

  // Filtro por papel: client-side sobre os eventos carregados. Só aparece quando há os dois papéis.
  const [role, setRole] = useState<RoleFilter>("all");
  const roleTabs = useMemo((): TabOption<RoleFilter>[] | null => {
    const organized = allEvents.filter((event) => event.roleInEvent === "organizer").length;
    const member = allEvents.length - organized;
    if (organized === 0 || member === 0) return null;
    return [
      { value: "all", label: `Todos (${allEvents.length})` },
      { value: "organizer", label: `Organizador (${organized})` },
      { value: "member", label: `Membro (${member})` },
    ];
  }, [allEvents]);

  const events = useMemo(
    () => (roleTabs && role !== "all" ? allEvents.filter((event) => event.roleInEvent === role) : allEvents),
    [allEvents, role, roleTabs],
  );
  const slider = useHorizontalSlider<HTMLUListElement>(events.length);

  const handleRoleChange = (next: RoleFilter) => {
    setRole(next);
    slider.trackRef.current?.scrollTo({ left: 0 });
  };

  return (
    <section className={styles.section} aria-labelledby="profile-events-title">
      <header className={styles.header}>
        <h2 id="profile-events-title" className={styles.title}>
          Eventos que participou
          {query.data && <span className={styles.count}>{query.data.total}</span>}
        </h2>

        {slider.canScroll && (
          <div className={styles.nav}>
            <Button
              iconOnly
              leftIcon={LuChevronLeft}
              variant="outline"
              scheme="neutral"
              radius="circle"
              size="sm"
              aria-label="Eventos anteriores"
              onClick={slider.scrollPrev}
              disabled={!slider.canPrev}
            />
            <Button
              iconOnly
              leftIcon={LuChevronRight}
              variant="outline"
              scheme="neutral"
              radius="circle"
              size="sm"
              aria-label="Próximos eventos"
              onClick={slider.scrollNext}
              disabled={!slider.canNext}
            />
          </div>
        )}
      </header>

      {roleTabs && <BaseTabBar tabs={roleTabs} activeTab={role} onTabChange={handleRoleChange} variant="subtle" compact />}

      {query.isError && events.length === 0 ? (
        <PublicRequestErrorState
          error={query.error}
          subject="os eventos"
          onRetry={() => void query.refetch()}
          isRetrying={query.isFetching}
        />
      ) : query.isPending ? (
        <div className={styles.track} aria-busy>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <div key={index} className={styles.slide}>
              <SkeletonBox width="100%" height="340px" radius="14px" animationDelay={`${index * 0.04}s`} />
            </div>
          ))}
        </div>
      ) : events.length === 0 ? (
        <EmptyStateFallback
          title="Nenhum evento ainda"
          description={
            isOwner
              ? "Os eventos em que você for organizador ou membro aparecerão aqui."
              : "Os eventos em que esta pessoa participa aparecerão aqui."
          }
          illustrationSrc={images.state_images.illustrations.large_no_event}
          illustrationAlt="Ilustração de nenhum evento encontrado"
          size="medium"
          showCircularBackground
          centered
        />
      ) : (
        <ul
          ref={slider.trackRef}
          className={styles.track}
          tabIndex={0}
          aria-label="Eventos que participei — use as setas do teclado para rolar"
        >
          {events.map((event) => (
            <li key={event.id} className={styles.slide}>
              <ProfileEventCard event={event} isOwner={isOwner} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ProfileEventsSection;
