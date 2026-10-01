import React, { useRef, useState } from "react";
import { TbBell } from "react-icons/tb";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext/useNotifications";
import NotificationController from "@/features/notifications/controller/NotificationController";
import HeaderIconAction from "../HeaderIconAction/HeaderIconAction";
import styles from "./LiveHeaderNotificationsBell.module.scss";

const MAX_BADGE = 99;

// Sino do header do live (desktop/tablet): abre o popover de notificações da plataforma — o mesmo
// (NotificationController) dos demais headers, com a lista, os filtros e o "marcar como lidas" — e mostra
// quantas não lidas há. O estado de aberto é local: o live não participa do sistema de toggles dos headers do
// app. O popover ancora no próprio sino.
const LiveHeaderNotificationsBell: React.FC = () => {
  const { unreadCount } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement>(null);

  const ariaLabel = unreadCount > 0 ? `Notificações (${unreadCount} não lidas)` : "Notificações";

  return (
    <>
      <span ref={triggerRef} className={styles.wrap}>
        <HeaderIconAction icon={TbBell} ariaLabel={ariaLabel} active={isOpen} onClick={() => setIsOpen((open) => !open)} />
        {unreadCount > 0 && (
          <span className={styles.badge} aria-hidden="true">
            {unreadCount > MAX_BADGE ? `${MAX_BADGE}+` : unreadCount}
          </span>
        )}
      </span>

      <NotificationController isOpen={isOpen} onClose={() => setIsOpen(false)} triggerRef={triggerRef} />
    </>
  );
};

export default LiveHeaderNotificationsBell;
