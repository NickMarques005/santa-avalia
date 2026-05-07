import React, { useState, useMemo } from "react";
import styles from "./CompletedEventsPage.module.scss";
import {
  CompletedEventsFilterType,
  CompletedEventsSortType,
} from "@/shared/types/controls/filter.types";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import mockCompletedEvents from "@/shared/mocks/completedEventsMockData";
import { CompletePublicEventPaths } from "@/shared/constants/paths/main/publicEventPaths";
import CompletedEventsHeader from "./components/CompletedEventsHeader";
import CompletedEventsControls from "./components/CompletedEventsControls";
import MobileCompletedEventsList from "./components/MobileCompletedEventsList";
import CompletedEventsGrid from "./components/CompletedEventsGrid";
import { LuClock } from "react-icons/lu";

function getEventStartDate(event: AcademicEvent): Date {
  const period = event.period;
  if (period?.slots && period.slots.length > 0) {
    let earliest: Date | null = null;
    for (const slot of period.slots) {
      const dateStr = period.startDate;
      if (!dateStr) continue;
      const time = slot.startTime;
      const iso = time ? `${dateStr}T${time}:00` : dateStr;
      const d = new Date(iso);
      if (isNaN(d.getTime())) continue;
      if (!earliest || d < earliest) earliest = d;
    }
    if (earliest) return earliest;
  }
  if (period?.startDate) {
    const d = new Date(period.startDate);
    if (!isNaN(d.getTime())) return d;
  }
  if (event.createdAt) {
    const d = new Date(event.createdAt);
    if (!isNaN(d.getTime())) return d;
  }
  if (event.updatedAt) {
    const d = new Date(event.updatedAt);
    if (!isNaN(d.getTime())) return d;
  }
  return new Date(0);
}

function getEventMemberCount(ev: AcademicEvent): number {
  return ev.members?.length ?? ev.memberIds?.length ?? 0;
}

const CompletedEventsPage: React.FC = () => {
  const { isTabletSmallDown, isMobileLargeDown } = useResponsive();
  const [sortBy, setSortBy] = useState<CompletedEventsSortType>("dateDesc");
  const [filterBy, setFilterBy] = useState<CompletedEventsFilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading] = useState(false);
  const sortedAndFilteredEvents = useMemo(() => {
    let events = [...mockCompletedEvents];
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      events = events.filter((e) => {
        const name = e.name?.toLowerCase() || "";
        const desc = e.description?.toLowerCase() || "";
        const shortDesc = e.shortDescription?.toLowerCase() || "";
        const location =
          e.location?.name?.toLowerCase() ||
          e.location?.address?.toLowerCase() ||
          "";
        return (
          name.includes(query) ||
          desc.includes(query) ||
          shortDesc.includes(query) ||
          location.includes(query)
        );
      });
    }
    if (filterBy === "lastMonth") {
      const now = new Date();
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      events = events.filter((e) => {
        const start = getEventStartDate(e);
        return start >= monthAgo && start <= now;
      });
    } else if (filterBy === "last3Months") {
      const now = new Date();
      const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      events = events.filter((e) => {
        const start = getEventStartDate(e);
        return start >= threeMonthsAgo && start <= now;
      });
    } else if (filterBy === "thisYear") {
      const now = new Date();
      const yearStart = new Date(now.getFullYear(), 0, 1);
      events = events.filter((e) => {
        const start = getEventStartDate(e);
        return start >= yearStart && start <= now;
      });
    }
    switch (sortBy) {
      case "dateAsc":
        events.sort(
          (a, b) =>
            getEventStartDate(a).getTime() - getEventStartDate(b).getTime(),
        );
        break;
      case "dateDesc":
        events.sort(
          (a, b) =>
            getEventStartDate(b).getTime() - getEventStartDate(a).getTime(),
        );
        break;
      case "nameAsc":
        events.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "nameDesc":
        events.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "members":
        events.sort((a, b) => getEventMemberCount(b) - getEventMemberCount(a));
        break;
    }
    return events;
  }, [sortBy, filterBy, searchQuery]);
  const handleLoadMore = () => {
    console.log("load more called");
  };
  return (
    <div className={styles.mainContainer}>
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <CompletedEventsHeader
            title="Eventos Concluídos"
            subtitle={
              isMobileLargeDown
                ? undefined
                : "Relembre os melhores momentos dos eventos que já aconteceram."
            }
          />

          <div className={styles.contentWrapper}>
            <div className={styles.content}>
              <div className={styles.topRow}>
                <AppRouteBreadcrumb
                  size="md"
                  labelMap={{
                    eventos: "Eventos",
                    pendentes: "Pendentes",
                    concluidos: "Concluídos",
                  }}
                  prefix={{
                    to: "/",
                    label: "Home",
                  }}
                />
                <ButtonLink
                  to={CompletePublicEventPaths.ROOT}
                  variant="filled"
                  scheme="primary"
                  radius="rounded"
                  rightIcon={LuClock}
                >
                  Ver próximos
                </ButtonLink>
              </div>

              <div className={styles.controlsBox}>
                <CompletedEventsControls
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  filterBy={filterBy}
                  onFilterChange={setFilterBy}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              </div>

              <div className={styles.contentBox}>
                {isTabletSmallDown ? (
                  <MobileCompletedEventsList
                    events={sortedAndFilteredEvents}
                    isLoading={isLoading}
                    onLoadMore={handleLoadMore}
                    hasMore={false}
                    isLoadingMore={false}
                  />
                ) : (
                  <CompletedEventsGrid
                    events={sortedAndFilteredEvents}
                    isLoading={isLoading}
                    onLoadMore={handleLoadMore}
                    hasMore={false}
                    isLoadingMore={false}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletedEventsPage;
