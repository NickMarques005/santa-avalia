
import { useSignOut } from "@/app/contexts/global/auth/SignOutContext/useSignOut";
import { AccountPopoverOptionKey } from "@/shared/types/ui/menu/account-popover-menu.types";

interface UseAccountPopoverOptionsHandlerParams {
  onPopoverClose: () => void;
}

export const useAccountPopoverOptionsHandler = ({
  onPopoverClose,
}: UseAccountPopoverOptionsHandlerParams) => {
  const { handleLogout } = useSignOut();

  const handlePopoverOptionClick = (key: AccountPopoverOptionKey) => {
    switch (key) {
      case "logout":
        handleLogout();
        break;
      default:
        console.warn("Opção não reconhecida no popover da conta:", key);
    }

    onPopoverClose();
  };

  return {
    handlePopoverOptionClick
  };
};
