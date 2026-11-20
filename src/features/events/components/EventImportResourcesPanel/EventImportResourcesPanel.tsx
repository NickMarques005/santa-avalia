import React, { useMemo } from "react";
import ImportResourcesFloatingPanel from "@/features/resource-import/components/ImportResourcesFloatingPanel";
import type { ImportResourceKind } from "@/features/resource-import/constants/importTemplates";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import { useProjectEditLock } from "@/features/events/hooks/useProjectEditLock";

interface Props {
  eventId: string | null;
  kind: ImportResourceKind;
  isOpen: boolean;
  onClose: () => void;
}

// Importação CSV nos Recursos do evento. Os nomes existentes só alimentam os
// avisos de duplicado na revisão (a listagem para em 100 — o servidor barra o
// resto do mesmo jeito).
const EventImportResourcesPanel: React.FC<Props> = ({ eventId, kind, isOpen, onClose }) => {
  const { lockReason } = useProjectEditLock();
  const enabled = isOpen && !!eventId;
  const projectsQuery = useListEventProjects({ eventId, limit: 100, enabled: enabled && kind === "projects" });
  const disciplinesQuery = useListEventDisciplines({ eventId, limit: 100, enabled });

  const projectNames = useMemo(() => (projectsQuery.data?.data ?? []).map((p) => p.name), [projectsQuery.data]);
  const disciplineNames = useMemo(() => (disciplinesQuery.data?.data ?? []).map((d) => d.name), [disciplinesQuery.data]);

  if (!eventId) return null;

  return (
    <ImportResourcesFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      kind={kind}
      owner={{ type: "event", eventId }}
      existingNames={kind === "projects" ? projectNames : disciplineNames}
      existingDisciplineNames={disciplineNames}
      lockReason={kind === "projects" ? lockReason : null}
    />
  );
};

export default EventImportResourcesPanel;
