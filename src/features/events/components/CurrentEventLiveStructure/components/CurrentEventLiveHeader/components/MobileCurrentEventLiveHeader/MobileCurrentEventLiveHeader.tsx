import React from "react";
import { TbBell, TbChevronLeft } from "react-icons/tb";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { useLiveHeaderMetrics } from "../../hooks/useLiveHeaderMetrics";
import { useLiveHeaderActions } from "../../hooks/useLiveHeaderActions";
import { useLiveHeaderMenu, type LiveHeaderMenuAction } from "../../hooks/useLiveHeaderMenu";
import HeaderIconAction from "../HeaderIconAction/HeaderIconAction";
import HeaderActionDropdown from "../HeaderActionDropdown/HeaderActionDropdown";
import LiveHeaderBackground from "../LiveHeaderBackground/LiveHeaderBackground";
import LiveHeaderCompactMetrics from "../LiveHeaderCompactMetrics/LiveHeaderCompactMetrics";
import type { CurrentEventLiveHeaderProps } from "../../types";
import styles from "./MobileCurrentEventLiveHeader.module.scss";

type LiveHeaderMobileAction = "notifications" | LiveHeaderMenuAction;

// Header do evento ao vivo pra isMobileLargeDown: só o essencial. Uma linha
// com voltar, título (+ "ao vivo") e ações; abaixo, os chips compactos —
// online, tempo restante, sessão (ícone) e progresso —, cada um abrindo o
// próprio popover de detalhes. Sem capa, descrição nem modo expandido; o vídeo
// de fundo fica (identidade da marca). As ações vão num único ActionDropdown.
const MobileCurrentEventLiveHeader: React.FC<CurrentEventLiveHeaderProps> = ({
  event,
  isLoading,
  videoSrc,
}) => {
  const metrics = useLiveHeaderMetrics(event);
  const { goBack } = useLiveHeaderActions(event);
  const { actions: menuActions, handleAction: handleMenuAction } = useLiveHeaderMenu(event);

  const eventName = event?.name ?? "Evento ao Vivo";
  const isLive = event?.status === "in_progress";

  const actions: ActionDropdownOption<LiveHeaderMobileAction>[] = [
    { label: "Notificações", value: "notifications", icon: TbBell },
    ...menuActions,
  ];

  const handleAction = (action: LiveHeaderMobileAction) => {
    if (action !== "notifications") handleMenuAction(action);
  };

  return (
    <header className={styles.header} aria-busy={isLoading}>
      <LiveHeaderBackground videoSrc={videoSrc} />

      <div className={styles.content}>
        <div className={styles.topRow}>
          <HeaderIconAction icon={TbChevronLeft} ariaLabel="Voltar" onClick={goBack} iconSize={22} />

          <div className={styles.titleBlock}>
            {isLoading ? (
              <div className={styles.titleSkeleton} />
            ) : (
              <>
                <h1 className={styles.title} title={eventName}>
                  {eventName}
                </h1>
                {isLive && (
                  <span className={styles.liveBadge}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    AO VIVO
                  </span>
                )}
              </>
            )}
          </div>

          <HeaderActionDropdown actions={actions} onSelect={handleAction} />
        </div>

        {isLoading || !event ? (
          <div className={styles.metricsSkeleton} />
        ) : (
          <LiveHeaderCompactMetrics event={event} metrics={metrics} isLive={isLive} size="sm" />
        )}
      </div>
    </header>
  );
};

export default MobileCurrentEventLiveHeader;
