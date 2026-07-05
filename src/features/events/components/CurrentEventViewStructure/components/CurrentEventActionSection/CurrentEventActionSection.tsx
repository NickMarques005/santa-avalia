import React from "react";
import styles from "./CurrentEventActionSection.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { CurrentEventActionSectionProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { TbChevronLeft } from "react-icons/tb";
import { FaUserPlus } from "react-icons/fa6";
import clsx from "clsx";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuBookmark, LuHeart, LuShare2 } from "react-icons/lu";

type SecondaryActionValue = "like" | "save" | "share";

const SECONDARY_ACTIONS: ActionDropdownOption<SecondaryActionValue>[] = [
  { value: "like", label: "Curtir evento", icon: LuHeart },
  { value: "save", label: "Salvar evento", icon: LuBookmark },
  { value: "share", label: "Compartilhar", icon: LuShare2 },
];

const CurrentEventActionSection: React.FC<CurrentEventActionSectionProps> = ({
  isLoading,
  onJoin,
  onLike,
  onShare,
  onSave,
}) => {
  const { hardNavigateToEventsRoot } = useEventNavigation();
  const { isTabletLargeDown } = useResponsive();

  // no mobile vira row com ícones
  const isMobile = isTabletLargeDown;

  const handleSecondary = (value: SecondaryActionValue) => {
    const actions: Record<SecondaryActionValue, (() => void) | undefined> = {
      like: onLike,
      save: onSave,
      share: onShare,
    };
    actions[value]?.();
  };

  return (
    <div className={styles.actionsSection}>
      <div
        className={clsx(styles.actionsCol, isMobile && styles.actionsColRow)}
      >
        <Button
          variant="outline"
          scheme="white"
          leftIcon={TbChevronLeft}
          onClick={hardNavigateToEventsRoot}
          width={isMobile ? undefined : "100%"}
          iconOnly={isMobile}
        >
          Voltar aos Eventos
        </Button>

        <div className={styles.mainActions}>
          <Button
            variant="filled"
            scheme="white"
            leftIcon={FaUserPlus}
            onClick={onJoin}
            disabled={isLoading}
            loading={isLoading}
            width={isMobile ? undefined : "100%"}
            iconOnly={isMobile}
          >
            Participar
          </Button>

          <ActionDropdown<SecondaryActionValue>
            label="Mais ações"
            buttonVariant="outline"
            buttonScheme="white"
            dropdownVariant="light"
            actions={SECONDARY_ACTIONS}
            onSelect={handleSecondary}
            dropdownMaxWidth={200}
            iconOnly={isMobile}
            showChevron={!isMobile}
            containerDropdownStyle={isMobile ? undefined : { width: "100%" }}
            toggleDropdownStyle={{
              width: isMobile ? undefined : "100%",
              justifyContent: "center",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CurrentEventActionSection;
