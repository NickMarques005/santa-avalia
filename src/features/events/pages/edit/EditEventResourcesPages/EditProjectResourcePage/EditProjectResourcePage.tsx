import React, { useState, useMemo } from "react";
import styles from "../EditResourcePage.module.scss";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import { Project } from "@/shared/types/features/project/project.types";
import BaseList from "@/shared/components/display/list/BaseList";
import CompactHorizontalProjectCard from "@/shared/components/display/card/project/CompactHorizontalProjectCard";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import InfoMessageBalloon from "@/shared/components/overlay/balloon/InfoMessageBalloon";
import {
  ProjectStatusDropdownOption,
  projectStatusDropdownOptions,
} from "@/shared/constants/options/dropdown/project/projectStatusDropdown.options";
import {
  projectResourceActionDropdownOptions,
  ProjectResourceActionType,
} from "@/shared/constants/options/dropdown/project/projectResourceActionDropdown.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ResourceToolbar from "@/features/events/components/shared/ResourceToolbar";
import { RiFolderOpenFill } from "react-icons/ri";
import { LuInfo } from "react-icons/lu";

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Sistema de Gestão Acadêmica",
    description: "Plataforma web para gestão de alunos e disciplinas",
    status: "presented",
    totalGrade: 9.5,
    formIds: ["f1", "f2"],
    groupMembers: [
      {
        id: "1",
        name: "João Silva",
        avatar: null,
      },
      {
        id: "2",
        name: "Maria Santos",
        avatar: null,
      },
    ],
    eventId: "1",
  },
  {
    id: "2",
    name: "App Mobile para Delivery",
    description: "Aplicativo mobile para pedidos de comida",
    status: "submitted",
    totalGrade: 8.7,
    formIds: ["f1"],
    groupMembers: [
      {
        id: "3",
        name: "Pedro Costa",
        avatar: null,
      },
    ],
    eventId: "1",
  },
  {
    id: "3",
    name: "Dashboard de Analytics",
    description: "Painel de métricas e indicadores de desempenho",
    status: "draft",
    totalGrade: null,
    formIds: ["f1", "f2", "f3"],
    groupMembers: [
      {
        id: "4",
        name: "Ana Lima",
        avatar: null,
      },
      {
        id: "5",
        name: "Carlos Souza",
        avatar: null,
      },
      {
        id: "6",
        name: "Julia Mendes",
        avatar: null,
      },
    ],
    eventId: "1",
  },
  {
    id: "4",
    name: "E-commerce Platform",
    description: "Loja virtual completa com carrinho e pagamento",
    status: "presented",
    totalGrade: 9.2,
    formIds: ["f1", "f2"],
    groupMembers: [
      {
        id: "7",
        name: "Rafael Alves",
        avatar: null,
      },
      {
        id: "8",
        name: "Beatriz Rocha",
        avatar: null,
      },
    ],
    eventId: "1",
  },
  {
    id: "5",
    name: "Sistema de Monitoramento IoT",
    description: "Plataforma para monitorar dispositivos IoT em tempo real",
    status: "not_presented",
    totalGrade: 6.5,
    formIds: ["f1"],
    groupMembers: [
      {
        id: "9",
        name: "Lucas Martins",
        avatar: null,
      },
    ],
    eventId: "1",
  },
];

const EditProjectResourcePage: React.FC = () => {
  const { isTabletSmallDown } = useResponsive();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ProjectStatusDropdownOption>("all");
  const filteredProjects = useMemo(() => {
    let filtered = mockProjects;
    if (statusFilter !== "all") {
      filtered = filtered.filter((project) => project.status === statusFilter);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (project) =>
          project.name.toLowerCase().includes(query) ||
          project.description?.toLowerCase().includes(query) ||
          project.groupMembers.some((member) =>
            member.name.toLowerCase().includes(query),
          ),
      );
    }
    return filtered;
  }, [searchQuery, statusFilter]);
  const handleEdit = (id: string) => {
    console.log("Editar projeto:", id);
  };
  const handleDelete = (id: string) => {
    console.log("Excluir projeto:", id);
  };
  const handleView = (id: string) => {
    console.log("Visualizar projeto:", id);
  };
  const handleClick = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
  };
  const handleAction = (action: ProjectResourceActionType) => {
    console.log("Ação do recurso:", action);
  };
  const hasFilters = searchQuery || statusFilter !== "all";
  const groupDescription =
    "Visualize e gerencie todos os projetos vinculados a este evento. Acompanhe o status, notas e membros de cada equipe.";
  return (
    <div className={styles.pageContainer}>
      <ContentGroup
        title="Projetos"
        description={!isTabletSmallDown ? groupDescription : undefined}
        groupIcon={<RiFolderOpenFill color="currentColor" />}
        groupIconSize={20}
        hasDivider={false}
        titleContent={
          isTabletSmallDown && (
            <InfoMessageBalloon
              message={groupDescription}
              icon={LuInfo}
              buttonSize={32}
              placement="bottom-start"
              maxWidth={380}
              variant="light"
              ariaLabel="Informações sobre projetos"
            />
          )
        }
      >
        <div className={styles.contentWrapper}>
          <ResourceToolbar
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Buscar projetos..."
            rightControls={
              <ActionDropdown<ProjectResourceActionType>
                actions={projectResourceActionDropdownOptions}
                onSelect={handleAction}
                ariaLabel="Mais ações"
                iconSize={20}
              />
            }
            leftControls={
              isTabletSmallDown && (
                <SelectDropdown<ProjectStatusDropdownOption>
                  options={projectStatusDropdownOptions}
                  selected={statusFilter}
                  onChange={setStatusFilter}
                  placeholder="Status"
                />
              )
            }
            bottomControls={
              !isTabletSmallDown && (
                <SelectDropdown<ProjectStatusDropdownOption>
                  options={projectStatusDropdownOptions}
                  selected={statusFilter}
                  onChange={setStatusFilter}
                  placeholder="Status"
                />
              )
            }
          />

          <BaseList
            items={filteredProjects}
            renderItem={(project) => (
              <CompactHorizontalProjectCard
                project={project}
                onClick={() => handleClick(project.id)}
                onView={() => handleView(project.id)}
                onEdit={() => handleEdit(project.id)}
                onDelete={() => handleDelete(project.id)}
              />
            )}
            gap={8}
            cardClassName={styles.listCard}
            emptyWrapperClassName={styles.customEmptyWrapper}
            emptyComponent={
              <EmptyStateFallback
                icon={"📁"}
                title={
                  hasFilters
                    ? "Nenhum projeto encontrado"
                    : "Nenhum projeto cadastrado"
                }
                description={
                  hasFilters
                    ? "Tente ajustar seus filtros de busca."
                    : "Este evento ainda não possui projetos vinculados."
                }
                size="medium"
                variant={"boxed"}
              />
            }
          />
        </div>
      </ContentGroup>
    </div>
  );
};

export default EditProjectResourcePage;
