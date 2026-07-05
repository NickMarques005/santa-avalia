import React, { useState } from "react";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ComponentFixedWrapper from "@/shared/components/composition/wrapper/ComponentFixedWrapper";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import pageStyles from "../EditEventPages.module.scss";
import { useCurrentEvent } from "@/features/events/contexts/CurrentEventContext";
import EditStatusSection from "./components/EditStatusSection";
import EditBasicInfoSection from "./components/EditBasicInfoSection";
import EditPeriodSection from "./components/EditPeriodSection";
import EditLocationSection from "./components/EditLocationSection";
import EditDisplaySettingsSection from "./components/EditDisplaySettingsSection";
import EditEventInfoToolbar from "./components/EditEventInfoToolbar";
import { LuPencil, LuPencilOff } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import clsx from "clsx";

const EditEventInfoPage: React.FC = () => {
  const { currentEvent } = useCurrentEvent();
  const { isTabletSmallDown, isTabletLargeDown } = useResponsive();
  const [editing, setEditing] = useState(false);

  if (!currentEvent) return null;

  const currentEventData = currentEvent.event;  // Dados do evento atual

  return (
    <>
      {isTabletSmallDown && (
        <ComponentFixedWrapper position="bottom-right">
          <IconToggleButton
            icon={editing ? LuPencilOff : LuPencil}
            ariaLabel={
              editing ? "Sair do modo de edição" : "Entrar em modo de edição"
            }
            title={editing ? "Sair da edição" : "Editar"}
            active={editing}
            onClick={() => setEditing((s) => !s)}
            size="xl"
            variant={editing ? "glass" : "filled"}
            scheme="primary"
            iconSize={22}
          />
        </ComponentFixedWrapper>
      )}

      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        <EditEventInfoToolbar
          currentEvent={currentEventData}
          editing={editing}
          onEditToggle={() => setEditing((s) => !s)}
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
                  <EditLocationSection location={currentEventData.location} />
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
