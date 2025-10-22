import React from "react";
import styles from "./CurrentEventActionSection.module.scss";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";
import { CurrentEventActionSectionProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";

const CurrentEventActionSection: React.FC<CurrentEventActionSectionProps> = ({
  isLoading,
  onJoin,
  onLike,
  onShare,
  onSave,
}) => {
  const { hardNavigateToEventsRoot } = useEventNavigation();
  const { isTabletSmallDown } = useResponsive();

  const goBackToEvents = () => {
    hardNavigateToEventsRoot();
  };

  return (
    <div className={styles.actionsSection}>
      <div className={styles.actionsContainer}>
        <div className={styles.actionRow}>
          {
            isTabletSmallDown ?
              <IconToggleButton
                icon="TbChevronLeft"
                ariaLabel="Voltar aos eventos"
                onClick={() => goBackToEvents()}
                variant="ghost"
                color="#fff"
                iconSize={24}
              /> :
              <SecondaryButton
                onClick={goBackToEvents}
                text={"Voltar aos Eventos"}
                variant="ghost"
                iconLeftName="TbChevronLeft"
                iconLeftSize={24}
                autoIconPadding
              />
          }

          <SecondaryButton
            onClick={onJoin}
            text="Participar"
            variant="ghost"
            iconLeftName="FaUserPlus"
            loading={isLoading}
            showLoader={true}
            disabled={isLoading}
          />
        </div>

        <div className={styles.actionRow}>
          <IconToggleButton
            icon="RiHeartLine"
            ariaLabel="Curtir evento"
            onClick={onLike}
            variant="ghost"
            color="#fff"
            iconSize={20}
          />

          <IconToggleButton
            icon="MdBookmarkBorder"
            ariaLabel="Salvar evento"
            onClick={onSave}
            variant="ghost"
            color="#fff"
            iconSize={20}
          />

          <IconToggleButton
            icon="MdShare"
            ariaLabel="Compartilhar evento"
            onClick={onShare}
            variant="ghost"
            color="#fff"
            iconSize={20}
          />
        </div>
      </div>
    </div>
  );
};

export default CurrentEventActionSection;