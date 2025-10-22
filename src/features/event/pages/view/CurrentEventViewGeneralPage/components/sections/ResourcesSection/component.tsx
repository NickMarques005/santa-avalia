
import React from "react";
import FormGroup from "@/shared/components/form/FormGroup";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import InfoRow from "@/shared/components/row/InfoRow";
import styles from "./ResourcesSection.module.scss";
import type { ResourcesSectionProps } from "./types";
import { getRoleAvatarColor } from "@/shared/utils/ui/colors/getRoleAvatarColor";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AvatarGroup from "@/shared/components/group/AvatarGroup";
import ResourceGroup from "@/shared/components/group/ResourceGroup";
import ResourceProjectItem from "@/shared/components/resource/ResourceProjectItem";
import ResourceEvaluationItem from "@/shared/components/resource/ResourceEvaluationItem";
import ResourceDisciplineItem from "@/shared/components/resource/ResourceDisciplineItem";
import ResourceReportItem from "@/shared/components/resource/ResourceReportItem";

const ResourcesSection: React.FC<ResourcesSectionProps> = ({ publicEvent, resources }) => {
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
    <FormGroup
      title="Recursos"
      groupIcon="LuLayers"
      groupIconSize={20}
      hasDivider={true}
      className={styles.wrapper}
    >
      <div className={styles.content}>
        <div className={styles.rowsContainer}>
          {/* Membros (keeps avatar group as before) */}
          <InfoRow
            iconVariant="wine"
            title="Membros do evento"
            subtitle="Participantes adicionados"
            icon={<BaseIcon name="FaUsers" />}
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
            icon={<BaseIcon name="TbFoldersFilled" />}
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
            icon={<BaseIcon name="HiClipboardDocumentList" />}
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
            icon={<BaseIcon name="RiBookMarkedFill" />}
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
            icon={<BaseIcon name="RiFileChartFill" />}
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
    </FormGroup>
  );
};

export default ResourcesSection;