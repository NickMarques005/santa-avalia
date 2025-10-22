export interface MainOverlaysContainerProps {
  // Notifications
  notificationsOpen: boolean;
  onNotificationsClose: () => void;
  notificationsTriggerRef: React.RefObject<HTMLElement>;

  // Account Menu
  accountMenuOpen: boolean;
  onAccountMenuClose: () => void;
  accountMenuTriggerRef: React.RefObject<HTMLElement>;
}