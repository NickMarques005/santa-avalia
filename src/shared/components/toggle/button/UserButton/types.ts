export interface UserButtonProps {
  userName: string;
  accountImageUri?: string;
  open: boolean;
  onToggle: () => void;
  triggerRef?: React.Ref<HTMLButtonElement>;
}
