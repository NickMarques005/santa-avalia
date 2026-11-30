import React, { useEffect } from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import CloseButton from "@/shared/components/controls/toggle/button/CloseButton";
import styles from "./EventInfoInnerContent.module.scss";
import { useEditEventInfo } from "@/features/events/subfeatures/edit/contexts/EditEventInfoContext";
import {
  INFO_PANEL_OBJECT_ID,
  useInfoEditingPresence,
} from "@/features/events/subfeatures/edit/contexts/InfoEditingPresenceContext";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import { useEditEventInfoHandler } from "../../hooks/useEditEventInfoHandler";
import EventInfoTabBar from "../EventInfoTabBar";
import EventInfoViewNavigation from "../views";
import { EditEventInfoTabType } from "../../constants/editEventInfoTab.options";
import { useTabNavigation } from "@/shared/hooks/internal-navigation/useTabNavigation";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import { LuPencilLine } from "react-icons/lu";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const EventInfoInnerContent: React.FC = () => {
  const { requestClose } = useEditEventInfo();
  const { isMobileLargeDown } = useResponsive();
  const { activeTab, previousTab, onTabChange } =
    useTabNavigation<EditEventInfoTabType>("basic");

  const { handleSave, isSubmitLoading, submitDisabled } =
    useEditEventInfoHandler({
      activeTab,
      onTabChange,
    });

  const { entriesByTarget, announceStart, announceStop } = useInfoEditingPresence();
  const presenceEntries = entriesByTarget.get(INFO_PANEL_OBJECT_ID) ?? [];

  // Este componente só monta enquanto o painel está aberto (BaseFloatingPanel
  // só renderiza {children} com isOpen=true) — então mount/unmount aqui já
  // corresponde a abrir/fechar o painel. Reanuncia a cada troca de aba pra
  // atualizar o `field` exibido pros demais usuários.
  useEffect(() => {
    announceStart("event-info", INFO_PANEL_OBJECT_ID, activeTab);
    return () => announceStop(INFO_PANEL_OBJECT_ID);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  return (
    <InternalNavigationProvider<EditEventInfoTabType>
      initialView="basic"
      viewMetadata={undefined}
    >
      <div className={styles.panelInner}>
        <div className={styles.headerWrapper}>
          <div className={styles.header}>
            <div className={styles.titleContainer}>
              <LuPencilLine size={22} color={"#555"} />
              <h2 className={styles.title}>Editar Informações</h2>
              {presenceEntries.length > 0 && (
                <ObjectPresenceBadge
                  entries={presenceEntries}
                  labelRenderer={(entry) => `${entry.actor.name} também está editando`}
                />
              )}
            </div>

            <CloseButton
              variant="glass"
              onClick={requestClose}
              size={isMobileLargeDown ? "md" : "lg"}
            />
          </div>

          <div className={styles.tabBarWrapper}>
            <EventInfoTabBar onTabChange={onTabChange} activeTab={activeTab} />
          </div>
        </div>

        <div className={styles.content}>
          <EventInfoViewNavigation
            activeTab={activeTab}
            previousTab={previousTab}
          />
        </div>

        <div className={styles.actionsContainer}>
          <Button scheme="neutral" variant="outline" onClick={requestClose}>
            Cancelar
          </Button>
          <Button
            leftIcon={LuPencilLine}
            onClick={handleSave}
            disabled={submitDisabled}
            loading={isSubmitLoading}
          >
            Salvar alterações
          </Button>
        </div>
      </div>
    </InternalNavigationProvider>
  );
};

export default EventInfoInnerContent;
