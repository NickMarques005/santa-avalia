import React, { useState } from "react";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ComponentFixedWrapper from "@/shared/components/composition/wrapper/ComponentFixedWrapper";
import pageStyles from "../EditEventPages.module.scss";
import { useCurrentEvent } from "@/features/events/contexts/CurrentEventContext";
import EditStatusSection from "./components/EditStatusSection";
import EditBasicInfoSection from "./components/EditBasicInfoSection";
import EditPeriodSection from "./components/EditPeriodSection";
import EditLocationSection from "./components/EditLocationSection";
import { LuPencil } from "react-icons/lu";

const EditEventInfoPage: React.FC = () => {
  const { currentEvent } = useCurrentEvent();
  const { isTabletSmallDown } = useResponsive();
  const [editing, setEditing] = useState(false);
  if (!currentEvent) {
    return null;
  }
  return (
    <>
      {isTabletSmallDown && (
        <ComponentFixedWrapper position="bottom-right">
          <IconToggleButton
            icon={LuPencil}
            ariaLabel={
              editing ? "Sair do modo de edição" : "Entrar em modo de edição"
            }
            title={editing ? "Sair da edição" : "Editar"}
            active={editing}
            onClick={() => setEditing((s) => !s)}
            size="xl"
            variant="filled"
            scheme={"primary"}
            iconSize={22}
          />
        </ComponentFixedWrapper>
      )}

      <div className={pageStyles.content}>
        <SectionHeader
          title="Informações do Evento"
          titleRightContent={
            <>
              {!isTabletSmallDown && (
                <IconToggleButton
                  icon={LuPencil}
                  ariaLabel={
                    editing
                      ? "Sair do modo de edição"
                      : "Entrar em modo de edição"
                  }
                  title={editing ? "Sair da edição" : "Editar"}
                  active={editing}
                  onClick={() => setEditing((s) => !s)}
                  size="sm"
                  variant="filled"
                  scheme={"primary"}
                  iconSize={20}
                  style={{
                    marginLeft: "0.5rem",
                  }}
                />
              )}
            </>
          }
        />

        <div className={pageStyles.sectionContainer}>
          <CustomWrapper variant={"outlined"}>
            <EditStatusSection currentEvent={currentEvent} />
          </CustomWrapper>

          <CustomWrapper variant={"outlined"}>
            <EditBasicInfoSection currentEvent={currentEvent} />
          </CustomWrapper>

          <CustomWrapper variant={"outlined"}>
            <EditPeriodSection period={currentEvent.period} />
          </CustomWrapper>

          <CustomWrapper variant={"outlined"}>
            <EditLocationSection location={currentEvent.location} />
          </CustomWrapper>
        </div>
      </div>
    </>
  );
};

export default EditEventInfoPage;
