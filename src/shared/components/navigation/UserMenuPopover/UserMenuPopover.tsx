import React from "react";
import { userMainOptions } from "@/shared/constants/options/menu/user/UserPopoverMain.options";
import { useUserOptionHandler } from "@/shared/hooks/options/useUserOptionHandler";
import MenuPopover from "@/shared/components/overlay/popover/MenuPopover";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { UserMainOptionKey } from "@/shared/types/ui/menu/user-main-menu.types";
import { UserMenuPopoverProps } from "./types";
import { useSignOut } from "@/app/contexts/global/auth/SignOutContext/useSignOut";

const UserMenuPopover: React.FC<UserMenuPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
}) => {
  const { handleLogout } = useSignOut();
  const { user } = useUser();

  const { handleOptionClick } = useUserOptionHandler({
    logout: handleLogout,
    onUserModalClose: onClose,
    user,
  });

  return (
    <MenuPopover<UserMainOptionKey>
      isOpen={isOpen}
      onClose={onClose}
      options={userMainOptions}
      onOptionClick={handleOptionClick}
      style={{ width: "200px" }}
      triggerRef={triggerRef}
      userRole={user?.role}
    />
  );
};

export default UserMenuPopover;
