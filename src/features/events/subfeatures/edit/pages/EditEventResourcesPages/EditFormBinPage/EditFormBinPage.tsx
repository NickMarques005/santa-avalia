import React from "react";
import { Navigate } from "react-router-dom";
import { LuClock, LuTrash2 } from "react-icons/lu";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import ResourceStatsBar from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceStatsBar";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import FormBinPage from "@/features/form/pages/FormBinPage";
import styles from "./EditFormBinPage.module.scss";

// Lixeira de formulários do evento: só para quem gerencia recursos e tem cargo de Gerente ou acima (mesma regra do backend). Cabeçalho
// compacto, no padrão das páginas de recursos (abaixo do título "Formulários do Evento", nunca competindo com ele).
const EditFormBinPage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;
  const { canManageForms } = useEventManagementPermissions(event);

  if (!event) return null;
  const formsPath = getCompleteResourcePath(event.id, "FORMS");
  if (!canManageForms) return <Navigate to={formsPath} replace />;

  return (
    <FormBinPage
      eventId={event.id}
      backTo={formsPath}
      backLabel="Voltar para Formulários"
      renderHeader={(stats) => (
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <IconTile icon={LuTrash2} size={44} color="#c42a3c" />
            <div className={styles.titleGroup}>
              <h2 className={styles.title}>Lixeira</h2>
              <p className={styles.subtitle}>
                Formulários ficam aqui por 30 dias antes de serem excluídos de
                vez.
              </p>
            </div>
          </div>
          <ResourceStatsBar
            items={[
              {
                key: "count",
                icon: LuTrash2,
                value: stats?.count ?? 0,
                label: "na lixeira",
              },
              {
                key: "expiring",
                icon: LuClock,
                value: stats?.expiringSoonCount ?? 0,
                label: "expiram em 7 dias",
              },
            ]}
          />
        </div>
      )}
    />
  );
};

export default EditFormBinPage;
