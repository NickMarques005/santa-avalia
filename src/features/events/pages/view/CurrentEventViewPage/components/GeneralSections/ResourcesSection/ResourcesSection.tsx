import React from "react";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import InfoRow from "@/shared/components/composition/row/InfoRow";
import styles from "./ResourcesSection.module.scss";
import type { ResourcesSectionProps } from "./types";
import { getRoleAvatarColor } from "@/shared/utils/ui/colors/getRoleAvatarColor";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ResourceGroup from "@/shared/components/primitives/group/ResourceGroup";
import ResourceProjectItem from "@/shared/components/display/resource/ResourceProjectItem";
import ResourceEvaluationItem from "@/shared/components/display/resource/ResourceEvaluationItem";
import ResourceDisciplineItem from "@/shared/components/display/resource/ResourceDisciplineItem";
import ResourceReportItem from "@/shared/components/display/resource/ResourceReportItem";
import { FaUsers } from "react-icons/fa6";
import { TbFoldersFilled } from "react-icons/tb";
import { HiClipboardDocumentList } from "react-icons/hi2";
import { RiBookMarkedFill, RiFileChartFill } from "react-icons/ri";
import { LuLayers } from "react-icons/lu";

const ResourcesSection: React.FC<ResourcesSectionProps> = ({
  publicEvent,
  resources,
}) => {
  const { isTabletSmallDown, isMobileDown } = useResponsive();
  if (!publicEvent) return null;
  const members = publicEvent.members ?? [];
  const maxVisibleMemberIcons = isMobileDown ? 3 : isTabletSmallDown ? 5 : 8;

  // resources may be undefined or partial: default to empty arrays
  const projects = resources?.projects?.items ?? [];
  const projectsTotal = resources?.projects?.total ?? projects.length;
  const evaluations = resources?.evaluations?.items ?? [];
  const evaluationsTotal = resources?.evaluations?.total ?? evaluations.length;
  const disciplines = resources?.disciplines?.items ?? [];
  const disciplinesTotal = resources?.disciplines?.total ?? disciplines.length;
  const reports = resources?.reports?.items ?? [];
  const reportsTotal = resources?.reports?.total ?? reports.length;

  // placeholder handlers -> replace with navigation or modal openers
  const handleViewAll = (type: string) => {
    console.log("View all resources:", type);
  };
  const handleOpenItem = (type: string, id?: string) => {
    console.log("open", type, id);
  };

  return (
    <ContentGroup
      title="Recursos"
      groupIcon={<LuLayers color="currentColor" />}
      groupIconSize={20}
      hasDivider={false}
      className={styles.wrapper}
    >
      <div className={styles.content}>
        <div className={styles.rowsContainer}>
          {/* Membros (keeps avatar group as before) */}
          <InfoRow
            iconVariant="wine"
            title="Membros do evento"
            subtitle="Participantes adicionados"
            icon={FaUsers}
            rowContent={
              <AvatarGroup
                members={members.map((m) => ({
                  id: m.id,
                  name: m.name,
                  avatar: m.avatar,
                  color: getRoleAvatarColor(m.role),
                }))}
                maxVisible={maxVisibleMemberIcons}
                size={44}
                noMembersLabel="Nenhum membro"
              />
            }
          />

          {/* Projetos */}
          <InfoRow
            iconVariant="wine"
            title="Projetos"
            subtitle="Projetos associados ao evento"
            icon={TbFoldersFilled}
            rowContent={
              <ResourceGroup
                items={projects}
                total={projectsTotal}
                maxVisible={3}
                renderItem={(project) => (
                  <ResourceProjectItem
                    project={project}
                    onClick={() => handleOpenItem("project", project.id)}
                  />
                )}
                onViewAll={() => handleViewAll("projects")}
                emptyLabel="Nenhum projeto"
              />
            }
          />

          {/* Avaliações */}
          <InfoRow
            iconVariant="wine"
            title="Avaliações"
            subtitle="Formulários / avaliações vinculadas"
            icon={HiClipboardDocumentList}
            rowContent={
              <ResourceGroup
                items={evaluations}
                total={evaluationsTotal}
                maxVisible={3}
                renderItem={(ev) => (
                  <ResourceEvaluationItem
                    evaluation={ev}
                    onClick={() => handleOpenItem("evaluation", ev.id)}
                  />
                )}
                onViewAll={() => handleViewAll("evaluations")}
                emptyLabel="Nenhuma avaliação"
              />
            }
          />

          {/* Disciplinas */}
          <InfoRow
            iconVariant="wine"
            title="Disciplinas"
            subtitle="Disciplinas relacionadas"
            icon={RiBookMarkedFill}
            rowContent={
              <ResourceGroup
                items={disciplines}
                total={disciplinesTotal}
                maxVisible={3}
                renderItem={(d) => (
                  <ResourceDisciplineItem
                    discipline={d}
                    onClick={() => handleOpenItem("discipline", d.id)}
                  />
                )}
                onViewAll={() => handleViewAll("disciplines")}
                emptyLabel="Nenhuma disciplina"
              />
            }
          />

          {/* Relatórios */}
          <InfoRow
            iconVariant="wine"
            title="Relatórios"
            subtitle="Relatórios gerados / exportações"
            icon={RiFileChartFill}
            rowContent={
              <ResourceGroup
                items={reports}
                total={reportsTotal}
                maxVisible={3}
                renderItem={(r) => (
                  <ResourceReportItem
                    report={r}
                    onClick={() => handleOpenItem("report", r.id)}
                  />
                )}
                onViewAll={() => handleViewAll("reports")}
                emptyLabel="Nenhum relatório"
              />
            }
          />
        </div>
      </div>
    </ContentGroup>
  );
};

export default ResourcesSection;
