import React from "react";
import { LuGraduationCap, LuPencil } from "react-icons/lu";
import { TbFolderOpen } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import PublicGroupMemberCard from "@/features/projects/components/_cards/PublicGroupMemberCard";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getPresentationProjectStatusDisplay } from "@/features/presentations/helpers/presentationProjectStatusDisplay";
import PresentationProjectThumb from "../PresentationProjectThumb";
import type { PresentationProjectViewFloatingPanelProps } from "./types";
import styles from "./PresentationProjectViewFloatingPanel.module.scss";

// Projeto não tem página própria na apresentação: este painel mostra capa, descrição, equipe e disciplinas.
const PresentationProjectViewFloatingPanel: React.FC<
  PresentationProjectViewFloatingPanelProps
> = ({ project, disciplines, canEdit, onEdit, onClose }) => {
  const members = project?.groupMembers ?? [];
  const linked = disciplines.filter((d) =>
    project?.disciplineIds?.includes(d.id),
  );

  return (
    <BaseFloatingPanel
      isOpen={!!project}
      onClose={onClose}
      height="100%"
      size="sm"
      overflow="hidden"
    >
      {project && (
        <>
          <FloatingPanelHeader
            title="Projeto"
            subtitle="Informações do projeto na apresentação."
            icon={TbFolderOpen}
            onClose={onClose}
          />
          <FloatingPanelContent>
            <div className={styles.hero}>
              <PresentationProjectThumb
                key={project.id}
                url={project.image?.url}
                size={64}
              />
              <div className={styles.heroInfo}>
                <h3 className={styles.name}>{project.name}</h3>
                <EventResourceStatusBadge {...getPresentationProjectStatusDisplay(project.status)} />
              </div>
            </div>

            <CustomWrapper fullHeight={false}>
              <ContentSection title="Descrição">
                <p
                  className={
                    project.description ? styles.description : styles.empty
                  }
                >
                  {project.description || "Sem descrição."}
                </p>
              </ContentSection>
            </CustomWrapper>

            <CustomWrapper fullHeight={false}>
              <ContentSection title={`Equipe (${members.length})`}>
                {members.length ? (
                  <ul className={styles.list}>
                    {members.map((member, i) => (
                      <li key={`${member.name}-${i}`}>
                        <PublicGroupMemberCard
                          member={{
                            id: `${project.id}-${i}`,
                            name: member.name,
                            avatarUrl: null,
                            isLeader: !!member.isLeader,
                          }}
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.empty}>Nenhum integrante cadastrado.</p>
                )}
              </ContentSection>
            </CustomWrapper>

            <CustomWrapper fullHeight={false}>
              <ContentSection title={`Disciplinas (${linked.length})`}>
                {linked.length ? (
                  <ul className={styles.list}>
                    {linked.map((discipline) => (
                      <li key={discipline.id} className={styles.discipline}>
                        <AvatarWrap
                          src={
                            discipline.avatarUrl ??
                            discipline.image?.url ??
                            undefined
                          }
                          alt={discipline.name}
                          icon={LuGraduationCap}
                          shape="rounded"
                          size={32}
                          variant="glass"
                          scheme="gray"
                          fallbackIconSize={15}
                        />
                        <span className={styles.disciplineName}>
                          {discipline.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.empty}>Nenhuma disciplina vinculada.</p>
                )}
              </ContentSection>
            </CustomWrapper>
          </FloatingPanelContent>
          <FloatingPanelFooter>
            <Button
              type="button"
              scheme="neutral"
              variant="outline"
              onClick={onClose}
            >
              Fechar
            </Button>
            {canEdit && (
              <Button leftIcon={LuPencil} onClick={() => onEdit(project)}>
                Editar
              </Button>
            )}
          </FloatingPanelFooter>
        </>
      )}
    </BaseFloatingPanel>
  );
};

export default PresentationProjectViewFloatingPanel;
