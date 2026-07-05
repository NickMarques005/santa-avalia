import React, { useState, useMemo } from "react";
import styles from "../EditResourcePage.module.scss";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import { Discipline } from "@/shared/types/features/discipline/discipline.types";
import BaseList from "@/shared/components/display/list/BaseList";
import DefaultDisciplineCard from "@/shared/components/display/card/discipline/DefaultDisciplineCard";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  disciplineResourceActionDropdownOptions,
  DisciplineResourceActionType,
} from "@/shared/constants/options/dropdown/discipline/disciplineResourceActionDropdown.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import InfoMessageBalloon from "@/shared/components/overlay/balloon/InfoMessageBalloon";
import ResourceToolbar from "@/features/events/components/shared/ResourceToolbar";
import { FaBookBookmark } from "react-icons/fa6";
import { LuInfo } from "react-icons/lu";

const mockDisciplines: Discipline[] = [
  {
    id: "1",
    name: "Engenharia de Software",
    description: "Princípios e práticas de desenvolvimento de software",
  },
  {
    id: "2",
    name: "Banco de Dados",
    description: "Modelagem e gerenciamento de bases de dados",
  },
  {
    id: "3",
    name: "Redes de Computadores",
    description: "Fundamentos de comunicação e protocolos de rede",
  },
  {
    id: "4",
    name: "Inteligência Artificial",
    description: "Algoritmos e técnicas de aprendizado de máquina",
  },
  {
    id: "5",
    name: "Desenvolvimento Web",
    description: "Tecnologias frontend e backend para web",
  },
  {
    id: "6",
    name: "Sistemas Operacionais",
    description: "Gerenciamento de recursos e processos computacionais",
  },
  {
    id: "7",
    name: "Estrutura de Dados",
    description: "Organização e manipulação eficiente de dados",
  },
  {
    id: "8",
    name: "Algoritmos",
    description: "Técnicas para resolução de problemas computacionais",
  },
];

const EditDisciplineResourcePage: React.FC = () => {
  const { isTabletSmallDown } = useResponsive();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDisciplines = useMemo(() => {
    if (!searchQuery.trim()) return mockDisciplines;
    const query = searchQuery.toLowerCase();
    return mockDisciplines.filter(
      (discipline) =>
        discipline.name.toLowerCase().includes(query) ||
        discipline.description?.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const handleEdit = (id: string) => {
    console.log("Editar disciplina:", id);
  };

  const handleDelete = (id: string) => {
    console.log("Excluir disciplina:", id);
  };

  const handleClick = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
  };

  const handleAction = (action: DisciplineResourceActionType) => {
    console.log("Ação do recurso:", action);
  };

  const groupDescription =
    "Gerencie as disciplinas associadas aos projetos deste evento. As disciplinas ajudam a organizar e categorizar os projetos por área de conhecimento.";

  return (
    <div className={styles.pageContainer}>
      <ContentGroup
        title="Disciplinas"
        description={!isTabletSmallDown ? groupDescription : undefined}
        groupIcon={<FaBookBookmark color="currentColor" />}
        groupIconSize={20}
        hasDivider={false}
        className={styles.groupSection}
        titleContent={
          isTabletSmallDown && (
            <InfoMessageBalloon
              message={groupDescription}
              icon={LuInfo}
              buttonSize={32}
              placement="bottom-start"
              maxWidth={380}
              variant="light"
              ariaLabel="Informações sobre disciplinas"
            />
          )
        }
      >
        <div className={styles.contentWrapper}>
          <ResourceToolbar
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Buscar disciplinas..."
            rightControls={
              <ActionDropdown<DisciplineResourceActionType>
                actions={disciplineResourceActionDropdownOptions}
                onSelect={handleAction}
                buttonScheme={isTabletSmallDown ? "neutral" : "white"}
                ariaLabel="Mais ações"
                iconSize={18}
                label={isTabletSmallDown ? "Ações" : undefined}
              />
            }
          />

          <BaseList
            items={filteredDisciplines}
            renderItem={(discipline) => (
              <DefaultDisciplineCard
                discipline={discipline}
                selected={selectedId === discipline.id}
                onClick={() => handleClick(discipline.id)}
                onEdit={() => handleEdit(discipline.id)}
                onDelete={() => handleDelete(discipline.id)}
              />
            )}
            cardMaxWidth={600}
            gap={8}
            emptyWrapperClassName={styles.customEmptyWrapper}
            emptyComponent={
              <EmptyStateFallback
                icon={"📚"}
                title={
                  searchQuery
                    ? "Nenhuma disciplina encontrada"
                    : "Nenhuma disciplina cadastrada"
                }
                description={
                  searchQuery
                    ? "Tente ajustar sua busca ou cadastre uma nova disciplina."
                    : "Este evento ainda não possui disciplinas vinculadas."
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

export default EditDisciplineResourcePage;
