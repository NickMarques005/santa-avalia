import React, { useMemo } from "react";
import styles from "./CurrentEventActionSection.module.scss";
import HelpButton from "@/features/documentation/components/HelpButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { CurrentEventActionSectionProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { TbChevronLeft } from "react-icons/tb";
import clsx from "clsx";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuShare2 } from "react-icons/lu";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import type { CurrentEventSecondaryAction } from "../../hooks/useCurrentEventViewActions";

const CurrentEventActionSection: React.FC<CurrentEventActionSectionProps> = ({
  isLoading,
  primaryAction,
  onSecondaryAction,
  isSaved,
}) => {
  const { navigateToEventsRoot } = useEventNavigation();
  const { isTabletLargeDown } = useResponsive();

  const secondaryActions = useMemo<
    ActionDropdownOption<CurrentEventSecondaryAction>[]
  >(
    () => [
      {
        value: "save",
        label: isSaved ? "Remover dos salvos" : "Salvar evento",
        icon: isSaved ? IoBookmark : IoBookmarkOutline,
      },
      { value: "share", label: "Compartilhar", icon: LuShare2 },
    ],
    [isSaved],
  );

  // no mobile vira row com ícones
  const isMobile = isTabletLargeDown;

  return (
    <div className={styles.actionsSection}>
      <div
        className={clsx(styles.actionsCol, isMobile && styles.actionsColRow)}
      >
        <div className={styles.topRow}>
          <Button
            variant="outline"
            scheme="white"
            leftIcon={TbChevronLeft}
            onClick={() => navigateToEventsRoot()}
            width={isMobile ? undefined : "100%"}
            iconOnly={isMobile}
          >
            Voltar aos Eventos
          </Button>
          <HelpButton slug="eventos/introducao" variant="outline" scheme="white" />
        </div>

        <div className={styles.mainActions}>
          {primaryAction.visible && (
            <Button
              variant="filled"
              scheme="white"
              leftIcon={primaryAction.icon}
              onClick={primaryAction.onClick}
              disabled={isLoading}
              loading={isLoading}
              width={isMobile ? undefined : "100%"}
              iconOnly={isMobile}
            >
              {primaryAction.label}
            </Button>
          )}

          <ActionDropdown<CurrentEventSecondaryAction>
            label="Mais ações"
            buttonVariant="outline"
            buttonScheme="white"
            dropdownVariant="light"
            actions={secondaryActions}
            onSelect={onSecondaryAction}
            dropdownMaxWidth={280}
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
