import React, { useState } from "react";
import clsx from "clsx";
import { TbChevronLeft } from "react-icons/tb";
import { LuCircleHelp } from "react-icons/lu";
import HelpDrawer from "@/features/documentation/components/HelpDrawer";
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
  /** Voltar inteiro numa linha própria, ícones embaixo (cápsula estreita abaixo da imagem) */
  stackedBack?: boolean;
}

// Cápsula de ações do header desktop/tablet: sempre voltar e notificações; as
// ações de gestão (ciclo de vida, configurações, editar) ficam num ActionDropdown
// no fim, que só aparece se houver alguma — avaliador comum não vê o menu. Fica à direita no
// compacto e abaixo da imagem no expandido. No mobile o header usa os mesmos
// handlers (useLiveHeaderActions/useLiveHeaderMenu) com layout próprio.
const LiveHeaderActions: React.FC<LiveHeaderActionsProps> = ({ event, className, stackedBack }) => {
  const { isTabletSmallDown } = useResponsive();
  const { goBack } = useLiveHeaderActions(event);
  const { actions, handleAction } = useLiveHeaderMenu(event);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    <div className={clsx(styles.actionsContainer, stackedBack && styles.stacked, className)}>
      {isTabletSmallDown && !stackedBack ? (
        <HeaderIconAction icon={TbChevronLeft} ariaLabel="Voltar" onClick={goBack} iconSize={22} />
      ) : (
        <Button
          scheme="white"
          variant="ghost"
          leftIcon={TbChevronLeft}
          onClick={goBack}
          className={stackedBack ? styles.stackedBack : undefined}
        >
          Voltar
        </Button>
      )}

      <LiveHeaderNotificationsBell eventId={event?.id} />

      <HeaderIconAction
        icon={LuCircleHelp}
        ariaLabel="Ajuda sobre o evento ao vivo"
        title="Ajuda"
        onClick={() => setIsHelpOpen(true)}
      />
      <HelpDrawer open={isHelpOpen} onClose={() => setIsHelpOpen(false)} slug="eventos/ao-vivo" />

      {actions.length > 0 && <HeaderActionDropdown actions={actions} onSelect={handleAction} />}
    </div>
  );
};

export default LiveHeaderActions;
