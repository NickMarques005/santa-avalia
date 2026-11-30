import React from "react";
import EventInfoEditFloatingPanel from "@/features/events/subfeatures/edit/components/EventInfoEditFloatingPanel";
import AddEventMembersFloatingPanel from "@/features/events/subfeatures/edit/components/AddEventMembersFloatingPanel";
import CreateEventDisciplineFloatingPanel from "@/features/events/components/CreateEventDisciplineFloatingPanel";
import AddDisciplineTemplatesFloatingPanel from "@/features/events/components/AddDisciplineTemplatesFloatingPanel";
import EditCurrentEventDisciplineSidebarPanel from "@/features/events/subfeatures/edit/components/EditCurrentEventDisciplineSidebarPanel";
import CreateEventFormFloatingPanel from "@/features/events/subfeatures/edit/components/CreateEventFormFloatingPanel";
import EditCurrentEventFormSidebarPanel from "@/features/events/subfeatures/edit/components/EditCurrentEventFormSidebarPanel";
import AlterFormLinkedProjectsFloatingPanel from "@/features/events/subfeatures/edit/components/AlterFormLinkedProjectsFloatingPanel";
import CreateEventProjectFloatingPanel from "@/features/events/subfeatures/edit/components/CreateEventProjectFloatingPanel";
import EditCurrentEventProjectSidebarPanel from "@/features/events/subfeatures/edit/components/EditCurrentEventProjectSidebarPanel";
import LinkProjectDisciplinesFloatingPanel from "@/features/events/subfeatures/edit/components/LinkProjectDisciplinesFloatingPanel";
import LinkProjectFormsFloatingPanel from "@/features/events/subfeatures/edit/components/LinkProjectFormsFloatingPanel";
import EditFormAssignmentFloatingPanel from "@/features/events/subfeatures/edit/components/EditFormAssignmentFloatingPanel";
import LinkDisciplineProjectsFloatingPanel from "@/features/events/subfeatures/edit/components/LinkDisciplineProjectsFloatingPanel";
import EditSessionSettingsFloatingPanel from "@/features/events/subfeatures/edit/components/EditSessionSettingsFloatingPanel";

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
