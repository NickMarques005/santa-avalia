import React from "react";
import MobileUserButton from "@/shared/components/controls/toggle/button/CompactUserButton";
import { MobileUserNavigationToggleProps } from "./types";
import styles from "./MobileUserNavigationToggle.module.scss";
import { useHeaderComponentSize } from "@/shared/hooks/ui/useHeaderComponentSize";

const MobileUserNavigationToggle: React.FC<MobileUserNavigationToggleProps> = ({
  userName,
  userRole,
  accountImageUri,
  triggerRef,
  isOpen,
  onToggle,
}) => {
  const headerSizes = useHeaderComponentSize("mobile");
  const isAdmin = userRole === "administrador";

  return (
    <div className={styles.navigationContainer} ref={triggerRef as React.Ref<HTMLDivElement>}>
      <MobileUserButton
        userName={userName}
        accountImageUri={accountImageUri}
        onToggle={onToggle}
        className={styles.userButton}
        open={isOpen}
        size={headerSizes.avatar}
        isAdmin={isAdmin}
      />
    </div>
  );
};

export default MobileUserNavigationToggle;