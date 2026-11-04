import React from "react";
import { TbChevronLeft } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { useLiveHeaderActions } from "../../hooks/useLiveHeaderActions";
import { useLiveHeaderMenu } from "../../hooks/useLiveHeaderMenu";
import HeaderIconAction from "../HeaderIconAction/HeaderIconAction";
import HeaderActionDropdown from "../HeaderActionDropdown/HeaderActionDropdown";
import LiveHeaderNotificationsBell from "../LiveHeaderNotificationsBell/LiveHeaderNotificationsBell";
import styles from "./LiveHeaderActions.module.scss";

interface LiveHeaderActionsProps {
  event: EventLiveData | null;
  className?: string;
}

// Cápsula de ações do header desktop/tablet: sempre voltar e notificações; as
// ações por permissão (estender prazo, configurações, minhas avaliações) ficam
// num ActionDropdown no fim, que só aparece se houver alguma. Fica à direita no
// compacto e abaixo da imagem no expandido. No mobile o header usa os mesmos
// handlers (useLiveHeaderActions/useLiveHeaderMenu) com layout próprio.
const LiveHeaderActions: React.FC<LiveHeaderActionsProps> = ({ event, className }) => {
  const { isTabletSmallDown } = useResponsive();
  const { goBack } = useLiveHeaderActions(event);
  const { actions, handleAction } = useLiveHeaderMenu(event);

  return (
    <div className={className ? `${styles.actionsContainer} ${className}` : styles.actionsContainer}>
      {isTabletSmallDown ? (
        <HeaderIconAction icon={TbChevronLeft} ariaLabel="Voltar" onClick={goBack} iconSize={22} />
      ) : (
        <Button scheme="white" variant="ghost" leftIcon={TbChevronLeft} onClick={goBack}>
          Voltar
        </Button>
      )}

      <LiveHeaderNotificationsBell eventId={event?.id} />

      {actions.length > 0 && <HeaderActionDropdown actions={actions} onSelect={handleAction} />}
    </div>
  );
};

export default LiveHeaderActions;
