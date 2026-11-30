import React, { useRef, useState } from "react";
import { TbBell } from "react-icons/tb";
import EventNotificationsController from "@/features/notifications/controller/EventNotificationsController";
import { useGetNotificationUnreadCount } from "@/features/notifications/services/useGetNotificationUnreadCount.api";
import HeaderIconAction from "../HeaderIconAction/HeaderIconAction";
import styles from "./LiveHeaderNotificationsBell.module.scss";

const MAX_BADGE = 99;

// Sino do header do live (desktop/tablet): abre o painel "Notificações do Evento" — só os avisos DESTE evento (andamento
// das avaliações e sessões, prazo estendido…), não as "Minhas Notificações" da plataforma — e mostra quantas não lidas
// há nele. O estado de aberto é local: o live não participa do sistema de toggles dos headers do app. O popover ancora
// no próprio sino.
interface LiveHeaderNotificationsBellProps {
  eventId?: string;
}

const LiveHeaderNotificationsBell: React.FC<LiveHeaderNotificationsBellProps> = ({ eventId }) => {
  const { data } = useGetNotificationUnreadCount({ eventId, enabled: !!eventId });
  const unreadCount = data?.data?.unread ?? 0;
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement>(null);

  if (!eventId) return null;

  const ariaLabel = unreadCount > 0 ? `Notificações do evento (${unreadCount} não lidas)` : "Notificações do evento";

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

      <EventNotificationsController eventId={eventId} isOpen={isOpen} onClose={() => setIsOpen(false)} triggerRef={triggerRef} />
    </>
  );
};

export default LiveHeaderNotificationsBell;
