import React from "react";
import MobileMainPageSidebar from "@/shared/components/sidebar/MobileMainPageSidebar";
import MobileUserSidebar from "@/shared/components/sidebar/MobileUserSidebar/component";
import { mainPageSidebarOptions } from "@/shared/constants/options/sidebar/MainPageSidebar.options";
import { MainMobileOverlaysContainerProps } from "./types";

const MainMobileOverlaysContainer: React.FC<MainMobileOverlaysContainerProps> = ({
  mainMenuOpen,
  onMainMenuClose,
  showUserSidebar,
  userAccountOpen,
  onUserAccountClose,
  userName,
  username,
  accountImageUri,
  userRole,
  onChatToggle,
  isChatOpen,
  onNotificationsToggle,
  isNotificationsOpen,
}) => {
  return (
    <>
      <MobileMainPageSidebar
        isOpen={mainMenuOpen}
        onClose={onMainMenuClose}
        menuItems={mainPageSidebarOptions}
      />

      {showUserSidebar && (
        <MobileUserSidebar
          isOpen={userAccountOpen}
          onClose={onUserAccountClose}
          userName={userName || "Usuário"}
          username={username || ""}
          accountImageUri={accountImageUri}
          variant="dark"
          onChatToggle={onChatToggle}
          isChatOpen={isChatOpen}
          onNotificationsToggle={onNotificationsToggle}
          isNotificationsOpen={isNotificationsOpen}
          userRole={userRole}
        />
      )}
    </>
  );
};

export default MainMobileOverlaysContainer;