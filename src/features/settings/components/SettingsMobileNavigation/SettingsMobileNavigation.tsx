import React from "react";
import DefaultBottomSheet from "@/shared/components/overlay/bottom-sheet/DefaultBottomSheet";
import SettingsMobileNavTrigger from "./components/SettingsMobileNavTrigger";
import SettingsMobileNavSheet from "./components/SettingsMobileNavSheet";
import styles from "./SettingsMobileNavigation.module.scss";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";

const SettingsMobileNavigation: React.FC = () => {
  const { isOpen, open, close } = useSimpleToggle(false);

  return (
    <div className={styles.wrapper}>
      <SettingsMobileNavTrigger onOpen={open} />

      <DefaultBottomSheet
        open={isOpen}
        onClose={close}
        title="Configurações"
        ariaLabel="Navegação de configurações"
      >
        <SettingsMobileNavSheet onNavigate={close} />
      </DefaultBottomSheet>
    </div>
  );
};

export default SettingsMobileNavigation;