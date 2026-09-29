import React from "react";
import EventInfoEditFloatingPanel from "@/features/events/components/EventInfoEditFloatingPanel";
import AddEventMembersFloatingPanel from "@/features/events/components/AddEventMembersFloatingPanel";
import CreateEventDisciplineFloatingPanel from "@/features/events/components/CreateEventDisciplineFloatingPanel";
import AddDisciplineTemplatesFloatingPanel from "@/features/events/components/AddDisciplineTemplatesFloatingPanel";
import EditCurrentEventDisciplineSidebarPanel from "@/features/events/components/EditCurrentEventDisciplineSidebarPanel";
import CreateEventFormFloatingPanel from "@/features/events/components/CreateEventFormFloatingPanel";
import EditCurrentEventFormSidebarPanel from "@/features/events/components/EditCurrentEventFormSidebarPanel";
import AlterFormLinkedProjectsFloatingPanel from "@/features/events/components/AlterFormLinkedProjectsFloatingPanel";
import CreateEventProjectFloatingPanel from "@/features/events/components/CreateEventProjectFloatingPanel";
import EditCurrentEventProjectSidebarPanel from "@/features/events/components/EditCurrentEventProjectSidebarPanel";
import LinkProjectDisciplinesFloatingPanel from "@/features/events/components/LinkProjectDisciplinesFloatingPanel";
import LinkProjectFormsFloatingPanel from "@/features/events/components/LinkProjectFormsFloatingPanel";
import EditFormAssignmentFloatingPanel from "@/features/events/components/EditFormAssignmentFloatingPanel";
import LinkDisciplineProjectsFloatingPanel from "@/features/events/components/LinkDisciplineProjectsFloatingPanel";
import EditSessionSettingsFloatingPanel from "@/features/events/components/EditSessionSettingsFloatingPanel";

// Agrupa os floating panels escopados à rota de edição do evento (montados
// dentro de CurrentEventEditStructure, ao lado do conteúdo roteado)
const CurrentEventEditPanelsGroup: React.FC = () => {
  return (
    <>
      <EventInfoEditFloatingPanel />
      <AddEventMembersFloatingPanel />
      <CreateEventDisciplineFloatingPanel />
      <AddDisciplineTemplatesFloatingPanel />
      <EditCurrentEventDisciplineSidebarPanel />
      <CreateEventFormFloatingPanel />
      <EditCurrentEventFormSidebarPanel />
      <AlterFormLinkedProjectsFloatingPanel />
      <CreateEventProjectFloatingPanel />
      <EditCurrentEventProjectSidebarPanel />
      <LinkProjectDisciplinesFloatingPanel />
      <LinkProjectFormsFloatingPanel />
      <EditFormAssignmentFloatingPanel />
      <LinkDisciplineProjectsFloatingPanel />
      <EditSessionSettingsFloatingPanel />
    </>
  );
};

export default CurrentEventEditPanelsGroup;
