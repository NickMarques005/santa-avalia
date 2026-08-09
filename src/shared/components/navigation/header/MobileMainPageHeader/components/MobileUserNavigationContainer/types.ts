
export interface MobileUserNavigationContainerProps {
  userName?: string;
  accountImageUri?: string | null;
  onNotificationsToggle: () => void;
  isNotificationsOpen: boolean;
  notificationsTriggerRef: React.RefObject<HTMLElement>;
  onAccountToggle: () => void;
  isAccountOpen: boolean;
  accountTriggerRef: React.RefObject<HTMLElement>;
}