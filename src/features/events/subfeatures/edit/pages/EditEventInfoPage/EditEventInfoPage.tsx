import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ComponentFixedWrapper from "@/shared/components/composition/wrapper/ComponentFixedWrapper";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import pageStyles from "../EditEventPages.module.scss";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventInfo } from "@/features/events/subfeatures/edit/contexts/EditEventInfoContext";
import { OPEN_INFO_PANEL_STATE_KEY } from "@/features/events/hooks/useAppEventCardActions";
import EditStatusSection from "./components/EditStatusSection";
import EditBasicInfoSection from "./components/EditBasicInfoSection";
import EditPeriodSection from "./components/EditPeriodSection";
import EditLocationSection from "./components/EditLocationSection";
import EditDisplaySettingsSection from "./components/EditDisplaySettingsSection";
import EditEventInfoToolbar from "./components/EditEventInfoToolbar";
import { LuPencil } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import clsx from "clsx";

const EditEventInfoPage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const { isTabletSmallDown, isTabletLargeDown } = useResponsive();
  const { open: openEditInfoPanel } = useEditEventInfo();
  const location = useLocation();
  const navigate = useNavigate();

  // Vem do dropdown de evento (useAppEventCardActions) — navega
  // direto pra cá e sinaliza pra abrir o painel, já que ele só existe dentro
  // da árvore de providers desta rota (não dá pra abrir de fora). Limpa o
  // state logo em seguida pra não reabrir num back/forward ou refresh.
  useEffect(() => {
    const state = location.state as Record<string, unknown> | null;
    if (!state?.[OPEN_INFO_PANEL_STATE_KEY]) return;
    openEditInfoPanel();
    navigate(location.pathname, { replace: true, state: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  if (!currentEvent) return null;

  const currentEventData = currentEvent.event;  // Dados do evento atual

  return (
    <>
      {isTabletSmallDown && (
        <EventPermissionGate require="canEditEvent">
          <ComponentFixedWrapper position="bottom-right">
            <IconToggleButton
              icon={LuPencil}
              ariaLabel="Editar informações"
              title="Editar informações"
              onClick={openEditInfoPanel}
              size="xl"
              variant="filled"
              scheme="primary"
              iconSize={22}
            />
          </ComponentFixedWrapper>
        </EventPermissionGate>
      )}

      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        {currentEventData.isArchived && (
          <InfoMessage dismissible={false}
            variant="warning"
            title="Evento arquivado"
            description="Este evento está arquivado e somente leitura — desarquive em Gestão para voltar a editar as informações."
          />
        )}

        <EditEventInfoToolbar
          currentEvent={currentEventData}
          showEditButton={!isTabletSmallDown}
        />

        {/* Grid raiz — 2 colunas iguais, colapsa em tablet-large */}
        <SectionGrid columns={isTabletLargeDown ? "1fr" : "1fr 1fr"} gap="md">
          {/* Status — linha inteira */}
          <SectionGridItem fullRow>
            <CustomWrapper variant="outlined">
              <EditStatusSection currentEvent={currentEventData} />
            </CustomWrapper>
          </SectionGridItem>

          {/* Informações Básicas (menor) + Agenda do Evento (maior) — 1fr / 1.4fr */}
          {/* Usamos um SectionGrid aninhado para definir proporção diferente nessa row */}
          <SectionGridItem fullRow>
            <SectionGrid columns={isTabletLargeDown ? "1fr" : "1fr 1.4fr"} gap="md">
              <SectionGridItem>
                <CustomWrapper variant="outlined">
                  <EditBasicInfoSection currentEvent={currentEventData} />
                </CustomWrapper>
              </SectionGridItem>
              <SectionGridItem>
                <CustomWrapper variant="outlined">
                  <EditPeriodSection period={currentEventData.period} />
                </CustomWrapper>
              </SectionGridItem>
            </SectionGrid>
          </SectionGridItem>

          {/* Localização + Organizadores — 1fr 1fr */}
          <SectionGridItem fullRow>
            <SectionGrid
              columns={isTabletLargeDown ? "1fr" : "1.4fr 1fr"}
              gap="md"
            >
              <SectionGridItem>
                <CustomWrapper variant="outlined">
                  <EditLocationSection
                    location={currentEventData.location}
                    eventId={currentEventData.id}
                  />
                </CustomWrapper>
              </SectionGridItem>
              <SectionGridItem>
                <CustomWrapper variant="outlined">
                  <EditDisplaySettingsSection
                    settings={currentEventData.settings}
                  />
                </CustomWrapper>
              </SectionGridItem>
            </SectionGrid>
          </SectionGridItem>
        </SectionGrid>
      </div>
    </>
  );
};

export default EditEventInfoPage;
