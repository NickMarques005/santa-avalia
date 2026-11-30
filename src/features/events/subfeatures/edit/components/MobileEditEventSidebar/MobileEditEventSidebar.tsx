import { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { LuCalendarCog } from "react-icons/lu";
import AnimatedSidebarWrapper from "@/shared/components/navigation/sidebar/sub-components/AnimatedSidebarWrapper";
import { useOverlayWidth } from "@/shared/hooks/ui/useOverlayWidth";
import styles from "./MobileEditEventSidebar.module.scss";
import type { MobileEditEventSidebarProps } from "./types";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import { currentEventEditTabOptions } from "@/features/events/constants/currentEventEditTab.options";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { useCurrentEventHeaderData } from "../CurrentEventEditHeader/hooks/useCurrentEventHeaderData";

const MobileEditEventSidebar = ({
  open,
  onClose,
}: MobileEditEventSidebarProps) => {
  const { width } = useOverlayWidth({
    defaultWidth: 300,
    fallbackScreenWidth: "88%",
    minScreenMargin: 16,
  });

  const mapping = {
    general: CompleteCurrentEventEditPaths.GENERAL,
    resources: CompleteCurrentEventEditPaths.RESOURCES,
    info: CompleteCurrentEventEditPaths.INFO,
    members: CompleteCurrentEventEditPaths.MEMBERS,
    tasks: CompleteCurrentEventEditPaths.TASKS,
    activities: CompleteCurrentEventEditPaths.ACTIVITIES,
    settings: CompleteCurrentEventEditPaths.SETTINGS,
    management: CompleteCurrentEventEditPaths.MANAGEMENT,
    sessions: CompleteCurrentEventEditPaths.SESSIONS,
  } as const;

  const { tabToPath } = useTabRouteNavigation(mapping, {
    idParamName: "slug",
    preserveSearch: true,
  });

  const { currentEvent } = useCurrentEditEvent();
  const { title, imgSrc } = useCurrentEventHeaderData(currentEvent?.event);
  const { hasAnyManagementAccess, canManageSettings } = useEventManagementPermissions(
    currentEvent?.event,
  );
  const visibleTabs = useMemo(
    () =>
      currentEventEditTabOptions.filter((opt) => {
        if (opt.value === "management") return hasAnyManagementAccess;
        if (opt.value === "settings") return canManageSettings;
        return true;
      }),
    [hasAnyManagementAccess, canManageSettings],
  );

  return (
    <AnimatedSidebarWrapper
      isOpen={open}
      onClose={onClose}
      position="left"
      animationType="slide-fade-left"
      width={width}
      slideDistance={300}
      showOverlay
      closeOnOverlayClick
      closeOnEscape
      lockScroll
      ariaLabel="Navegação de edição do evento"
    >
      <div className={styles.sidebarInner}>
        <div className={styles.headerSection}>
          <div className={styles.headerWrapper}>
            <div className={styles.eventBadge}>
              <div className={styles.eventIconBox}>
                {imgSrc ? (
                  <img
                    src={imgSrc}
                    alt=""
                    aria-hidden
                    className={styles.eventImage}
                  />
                ) : (
                  <LuCalendarCog size={20} color="#fff" />
                )}
              </div>
              <div className={styles.eventText}>
                <span className={styles.eventEyebrow}>Editar evento</span>
                <span className={styles.eventTitle}>{title ?? "Evento"}</span>
              </div>
            </div>
          </div>
        </div>

        <nav
          className={styles.menuWrapper}
          aria-label="Abas de edição do evento"
        >
          <ul>
            {visibleTabs.map(({ value, label, icon: Icon }) => (
              <li key={value}>
                <NavLink
                  to={tabToPath[value]}
                  className={({ isActive }) =>
                    `${styles.menuItem} ${isActive ? styles.active : ""}`
                  }
                  aria-label={label}
                >
                  <div className={styles.iconBox}>
                    {Icon && <Icon size={18} />}
                  </div>
                  <span className={styles.itemLabel}>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </AnimatedSidebarWrapper>
  );
};

export default MobileEditEventSidebar;
