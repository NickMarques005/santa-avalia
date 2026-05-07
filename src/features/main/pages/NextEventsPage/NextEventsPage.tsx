import React, { useState, useMemo } from "react";
import styles from "./NextEventsPage.module.scss";
import {
  NextEventsFilterType,
  NextEventsSortType,
} from "@/shared/types/controls/filter.types";
import mockNextEvents from "@/shared/mocks/NextEventsMockData";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import NextEventsHeader from "./components/NextEventsHeader";
import NextEventsControls from "./components/NextEventsControls";
import MobileNextEventsList from "./components/MobileNextEventsList";
import NextEventsGrid from "./components/NextEventsGrid";
import { FaRegSquareCheck } from "react-icons/fa6";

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
const NextEventsPage: React.FC = () => {
  const { isTabletSmallDown, isMobileLargeDown } = useResponsive();
  const [sortBy, setSortBy] = useState<NextEventsSortType>("dateAsc");
  const [filterBy, setFilterBy] = useState<NextEventsFilterType>("all");
  const [isLoading] = useState(false);
  const sortedAndFilteredEvents = useMemo(() => {
    let events = [...mockNextEvents];
    if (filterBy === "thisMonth") {
      const now = new Date();
      const startOfMonth = new Date(
        now.getFullYear(),
        now.getMonth(),
        1,
        0,
        0,
        0,
        0,
      );
      const startOfNextMonth = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        1,
        0,
        0,
        0,
        0,
      );
      const endOfMonth = new Date(startOfNextMonth.getTime() - 1);
      events = events.filter((e) => {
        const start = getEventStartDate(e);
        return start >= startOfMonth && start <= endOfMonth;
      });
    } else if (filterBy === "thisWeek") {
      const now = new Date();
      const weekLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      events = events.filter((e) => {
        const start = getEventStartDate(e);
        return start >= now && start <= weekLater;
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
  }, [sortBy, filterBy]);
  const handleLoadMore = () => {
    console.log("load more called");
  };
  return (
    <div className={styles.mainContainer}>
      <NextEventsHeader
        title="Próximos Eventos"
        subtitle={
          isMobileLargeDown
            ? undefined
            : "Tudo o que você precisa saber sobre os eventos que vêm por aí."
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
              to={completedEventsPath()}
              variant="outline"
              scheme="neutral"
              radius="rounded"
              rightIcon={<FaRegSquareCheck color={"#444"} size={18} />}
            >
              Ver concluídos
            </ButtonLink>
          </div>

          <div className={styles.controlsBox}>
            <NextEventsControls
              sortBy={sortBy}
              onSortChange={setSortBy}
              filterBy={filterBy}
              onFilterChange={setFilterBy}
            />
          </div>

          <div className={styles.contentBox}>
            {isTabletSmallDown ? (
              <MobileNextEventsList
                events={sortedAndFilteredEvents}
                isLoading={isLoading}
                onLoadMore={handleLoadMore}
                hasMore={false}
                isLoadingMore={false}
              />
            ) : (
              <NextEventsGrid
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
  );
};
export default NextEventsPage;
