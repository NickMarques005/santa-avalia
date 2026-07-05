import React, { useState } from "react";
import {
  MdGroup,
  MdDescription,
  MdEmail,
  MdMoreHoriz,
  MdCalendarToday,
  MdExpandLess,
  MdExpandMore,
} from "react-icons/md";
import styles from "./AvailableEventsSidebar.module.scss";
import {
  SidebarPendingIconType,
  SidebarPendingItem,
  SidebarRecentActivity,
  UpcomingAuthEventItem,
} from "../../types/sidebar.types";

// ── Icon config for pending items ─────────────────────────────────────────────
interface PendingIconConfig {
  Icon: React.ElementType;
  bg: string;
  color: string;
}

const PENDING_ICON_MAP: Record<SidebarPendingIconType, PendingIconConfig> = {
  user_group: { Icon: MdGroup, bg: "#fff7ed", color: "#ea580c" },
  document: { Icon: MdDescription, bg: "#eff6ff", color: "#2563eb" },
  mail: { Icon: MdEmail, bg: "#f5f3ff", color: "#7c3aed" },
};

// ── Month labels ──────────────────────────────────────────────────────────────
const PT_MONTHS_SHORT = [
  "JAN",
  "FEV",
  "MAR",
  "ABR",
  "MAI",
  "JUN",
  "JUL",
  "AGO",
  "SET",
  "OUT",
  "NOV",
  "DEZ",
];
const fmtUpcoming = (iso: string) => ({
  day: iso.split("-")[2].replace(/^0/, ""),
  month: PT_MONTHS_SHORT[parseInt(iso.split("-")[1], 10) - 1] ?? "",
});

// ── Avatar (initial fallback) ─────────────────────────────────────────────────
const ActivityAvatar: React.FC<{ name?: string; src?: string | null }> = ({
  name,
  src,
}) => {
  if (src) {
    return <img src={src} alt={name ?? ""} className={styles.avatarImg} />;
  }
  const initial = name?.charAt(0).toUpperCase() ?? "?";
  return (
    <div className={styles.avatarFallback} aria-label={name}>
      <span className={styles.avatarInitial}>{initial}</span>
    </div>
  );
};

// ── Props ─────────────────────────────────────────────────────────────────────
interface AvailableEventsSidebarProps {
  pendingItems: SidebarPendingItem[];
  pendingCount?: number;
  upcomingEvents: UpcomingAuthEventItem[];
  recentActivities: SidebarRecentActivity[];
}

// ── Component ─────────────────────────────────────────────────────────────────
const AvailableEventsSidebar: React.FC<AvailableEventsSidebarProps> = ({
  pendingItems,
  pendingCount,
  upcomingEvents,
  recentActivities,
}) => {
  const [activityExpanded, setActivityExpanded] = useState(true);

  return (
    <div className={styles.sidebar}>
      {/* ── Widget 1: Convites e pendências ──────────────────────────────── */}
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <div className={styles.widgetTitleRow}>
            <span className={styles.widgetTitle}>Convites e pendências</span>
            {!!pendingCount && (
              <span className={styles.badge}>{pendingCount}</span>
            )}
          </div>
          <button className={styles.moreBtn} aria-label="Mais opções">
            <MdMoreHoriz size={18} />
          </button>
        </div>

        <ul className={styles.pendingList}>
          {pendingItems.map((item) => {
            const cfg = PENDING_ICON_MAP[item.iconType];
            return (
              <li key={item.id} className={styles.pendingItem}>
                <div
                  className={styles.pendingIcon}
                  style={{ background: cfg.bg }}
                >
                  <cfg.Icon size={18} color={cfg.color} />
                </div>
                <div className={styles.pendingInfo}>
                  <span className={styles.pendingTitle}>{item.title}</span>
                  <span className={styles.pendingTime}>{item.timeAgo}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <button className={styles.widgetAction}>Ver todas as pendências</button>
      </div>

      {/* ── Widget 2: Próximos eventos ────────────────────────────────────── */}
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <span className={styles.widgetTitle}>Próximos eventos</span>
        </div>

        <ul className={styles.upcomingList}>
          {upcomingEvents.map((ev) => {
            const { day, month } = fmtUpcoming(ev.startDate);
            const urgent = ev.daysUntil <= 7;
            return (
              <li key={ev.id} className={styles.upcomingItem}>
                <div
                  className={`${styles.upcomingDate} ${urgent ? styles.upcomingDateUrgent : ""}`}
                >
                  <span
                    className={`${styles.upcomingDay} ${urgent ? styles.upcomingDayUrgent : ""}`}
                  >
                    {day}
                  </span>
                  <span className={styles.upcomingMonth}>{month}</span>
                </div>
                <div className={styles.upcomingInfo}>
                  <span className={styles.upcomingName}>{ev.name}</span>
                  <span className={styles.upcomingDays}>
                    <MdCalendarToday size={11} />
                    Começa em {ev.daysUntil} dia{ev.daysUntil !== 1 ? "s" : ""}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <button className={styles.widgetAction}>Ver calendário completo</button>
      </div>

      {/* ── Widget 3: Atividade recente (collapsible) ─────────────────────── */}
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <span className={styles.widgetTitle}>Atividade recente</span>
          <button
            className={styles.collapseBtn}
            onClick={() => setActivityExpanded((v) => !v)}
            aria-label={activityExpanded ? "Recolher" : "Expandir"}
          >
            {activityExpanded ? (
              <MdExpandLess size={20} />
            ) : (
              <MdExpandMore size={20} />
            )}
          </button>
        </div>

        {activityExpanded && (
          <>
            <ul className={styles.activityList}>
              {recentActivities.map((act) => (
                <li key={act.id} className={styles.activityItem}>
                  <ActivityAvatar name={act.actorName} src={act.actorAvatar} />
                  <div className={styles.activityInfo}>
                    <p className={styles.activityText}>
                      {act.actorName && <strong>{act.actorName} </strong>}
                      {act.actionText} <strong>{act.entityName}</strong>
                    </p>
                    <span className={styles.activityTime}>{act.timeAgo}</span>
                  </div>
                </li>
              ))}
            </ul>

            <button className={styles.widgetAction}>
              Ver todas as atividades
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AvailableEventsSidebar;
