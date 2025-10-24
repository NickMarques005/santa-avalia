import React, { useMemo } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import styles from "./EditEventResourcesStructure.module.scss";
import FormHeader from "@/shared/components/form/FormHeader";
import VerticalNavBar from "@/shared/components/navigation/VerticalNavBar/VerticalNavBar";
import { RelativeResourcePaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { editResourceNavOptions, EditResourceNavType } from "@/shared/constants/options/navbar/editResourceNav.options";
import { useCurrentEvent } from "@/features/event/contexts/CurrentEventContext";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import { CurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import AppPaths from "@/shared/constants/paths/app/appPaths";

const EditEventResourcesStructure: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentEvent } = useCurrentEvent();

  const activeNav = useMemo((): EditResourceNavType => {
    const path = location.pathname;

    // Verifica qual recurso está ativo baseado no path
    if (path.includes(`/${RelativeResourcePaths.DISCIPLINES}`)) return "disciplines";
    if (path.includes(`/${RelativeResourcePaths.EVALUATIONS}`)) return "evaluations";
    if (path.includes(`/${RelativeResourcePaths.REPORTS}`)) return "reports";

    return "projects"; // default
  }, [location.pathname]);

  const handleNavigate = (_value: EditResourceNavType, resourcePath: string) => {
    if (!currentEvent?.slug) return;

    // Constrói o path absoluto completo
    const absolutePath = `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/${currentEvent.slug}/${CurrentEventEditPaths.RESOURCES}/${resourcePath}`;

    navigate(absolutePath);
  };

  return (
    <div className={styles.content}>
      <FormHeader title="Recursos do Evento" />

      <div className={styles.resourceContainer}>
        <div className={styles.navContainer}>
          <VerticalNavBar
            options={editResourceNavOptions}
            activeValue={activeNav}
            variant="ghost"
            onNavigate={handleNavigate}
          />
        </div>

        <div className={styles.wrapper}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default EditEventResourcesStructure;