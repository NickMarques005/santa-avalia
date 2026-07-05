import React, { useMemo } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import styles from "./EditEventResourcesStructure.module.scss";
import pageStyles from "../../pages/edit/EditEventPages.module.scss";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import NavBar from "@/shared/components/navigation/nav-bar/NavBar/NavBar";
import { RelativeResourcePaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import {
  editResourceNavOptions,
  EditResourceNavType,
} from "@/shared/constants/options/navbar/editResourceNav.options";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import { CurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import AppPaths from "@/shared/constants/paths/app/appPaths";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { eventResourceActionDropdownOptions } from "@/shared/constants/options/dropdown/event/eventResourceActionDropdown.options";
import ComponentFixedWrapper from "@/shared/components/composition/wrapper/ComponentFixedWrapper";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentEvent } from "../../contexts/CurrentEventContext";
import { useCreateEventResource } from "../../hooks/useCreateEventResource";
import { LuPlus } from "react-icons/lu";

const EditEventResourcesStructure: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentEvent } = useCurrentEvent();
  const { handleCreateEventResource } = useCreateEventResource();
  const { isTabletSmallDown } = useResponsive();
  const activeNav = useMemo((): EditResourceNavType => {
    const path = location.pathname;

    // Verifica qual recurso está ativo baseado no path
    if (path.includes(`/${RelativeResourcePaths.DISCIPLINES}`))
      return "disciplines";
    if (path.includes(`/${RelativeResourcePaths.EVALUATIONS}`))
      return "evaluations";
    if (path.includes(`/${RelativeResourcePaths.REPORTS}`)) return "reports";
    return "projects"; // default
  }, [location.pathname]);
  const handleNavigate = (
    _value: EditResourceNavType,
    resourcePath: string,
  ) => {
    if (!currentEvent?.event.slug) return;

    // Constrói o path absoluto completo
    const absolutePath = `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/${currentEvent.event.slug}/${CurrentEventEditPaths.RESOURCES}/${resourcePath}`;
    navigate(absolutePath);
  };
  return (
    <>
      {isTabletSmallDown && (
        <ComponentFixedWrapper position="bottom-right">
          <IconToggleButton
            icon={LuPlus}
            ariaLabel={"Criar novo recurso"}
            title={"Criar Recurso do evento"}
            onClick={() => console.log("Acionar Drawer para escolher recurso")}
            size="xl"
            variant="filled"
            scheme={"action"}
            iconSize={22}
          />
        </ComponentFixedWrapper>
      )}
      <div className={pageStyles.content}>
        <SectionHeader
          title="Recursos do Evento"
          rightContent={
            !isTabletSmallDown && (
              <ActionDropdown
                label="Criar Novo Recurso"
                icon={LuPlus}
                iconSize={18}
                buttonVariant="outline"
                buttonScheme="action"
                actions={eventResourceActionDropdownOptions}
                onSelect={handleCreateEventResource}
                ariaLabel="Criar novo recurso do evento"
                showChevron={false}
              />
            )
          }
        />

        <div className={styles.resourceContainer}>
          <div className={styles.navContainer}>
            <NavBar
              options={editResourceNavOptions}
              activeValue={activeNav}
              variant="ghost"
              layout="vertical"
              onNavigate={handleNavigate}
            />
          </div>

          <CustomWrapper className={styles.wrapper}>
            <Outlet />
          </CustomWrapper>
        </div>
      </div>
    </>
  );
};

export default EditEventResourcesStructure;
