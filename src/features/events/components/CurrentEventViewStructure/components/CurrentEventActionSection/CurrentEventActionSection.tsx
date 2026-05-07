import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./CurrentEventActionSection.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { CurrentEventActionSectionProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { TbChevronLeft } from "react-icons/tb";
import { FaUserPlus } from "react-icons/fa6";
import { RiHeartLine } from "react-icons/ri";
import { MdBookmarkBorder, MdShare } from "react-icons/md";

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
          {isTabletSmallDown ? (
            <IconToggleButton
              icon={TbChevronLeft}
              ariaLabel="Voltar aos eventos"
              onClick={() => goBackToEvents()}
              variant="ghost"
              iconSize={24}
            />
          ) : (
            <Button
              scheme="neutral"
              variant="ghost"
              leftIcon={TbChevronLeft}
              onClick={goBackToEvents}
            >
              {"Voltar aos Eventos"}
            </Button>
          )}
          <Button
            scheme="neutral"
            variant="ghost"
            leftIcon={FaUserPlus}
            onClick={onJoin}
            disabled={isLoading}
            loading={isLoading}
          >
            Participar
          </Button>
        </div>

        <div className={styles.actionRow}>
          <IconToggleButton
            icon={RiHeartLine}
            ariaLabel="Curtir evento"
            onClick={onLike}
            variant="ghost"
            iconSize={20}
          />

          <IconToggleButton
            icon={MdBookmarkBorder}
            ariaLabel="Salvar evento"
            onClick={onSave}
            variant="ghost"
            iconSize={20}
          />

          <IconToggleButton
            icon={MdShare}
            ariaLabel="Compartilhar evento"
            onClick={onShare}
            variant="ghost"
            iconSize={20}
          />
        </div>
      </div>
    </div>
  );
};

export default CurrentEventActionSection;
