
export interface MobileUserNavigationContainerProps {
  userName?: string;
  accountImageUri?: string | null;
  onChatToggle: () => void;
  isChatOpen: boolean;
  chatTriggerRef: React.RefObject<HTMLElement>;
  onNotificationsToggle: () => void;
  isNotificationsOpen: boolean;
  notificationsTriggerRef: React.RefObject<HTMLElement>;
  onAccountToggle: () => void;
  isAccountOpen: boolean;
  accountTriggerRef: React.RefObject<HTMLElement>;
}