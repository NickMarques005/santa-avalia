import React, { useMemo, useState } from "react";
import { LuLayoutList } from "react-icons/lu";
import DnDPanelWrapper from "@/shared/components/utility/drag/DnDPanelWrapper";
import { useScreenSidePanel } from "@/shared/components/composition/screen/ScreenSidePanel";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import DraggableProjectCard from "../dnd/DraggableProjectCard";
import styles from "./SessionAssignableSidebar.module.scss";
import { SessionAssignableSidebarProps } from "./types";

// Busca client-side sobre os projectGroups já carregados pela página
//  — evita uma segunda query paginada só para a sidebar quando os dados já estão em memória.
const SessionAssignableSidebar: React.FC<SessionAssignableSidebarProps> = ({
  open,
  onClose,
  projectGroups,
  renderAssignment,
}) => {
  const [search, setSearch] = useState("");
  // O header de CurrentEventEditStructure é `position: fixed` com altura
  // animada (encolhe ao rolar) — sem repassar esse mesmo offset, o painel
  // "sticky" gruda num ponto mais alto que o header e fica escondido atrás
  // dele
  const { topOffset } = useScreenSidePanel();

  // Calculado sobre os grupos COMPLETOS (não os filtrados pela busca): a busca
  // por formulário reduz group.assignments, e um projeto com 1 item designado
  // e 3 pendentes apareceria como "Tudo designado" se só o item designado
  // casasse com o termo.
  const fullyAssignedProjectIds = useMemo(
    () =>
      new Set(
        projectGroups
          .filter(
            (group) =>
              group.assignments.length > 0 &&
              group.assignments.every((a) => a.currentSessionId != null),
          )
          .map((group) => group.projectId),
      ),
    [projectGroups],
  );

  const filteredGroups = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return projectGroups;
    return projectGroups
      .map((group) => {
        if (group.projectName.toLowerCase().includes(term)) return group;
        const assignments = group.assignments.filter((a) =>
          a.formTitle.toLowerCase().includes(term),
        );
        return assignments.length > 0 ? { ...group, assignments } : null;
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [projectGroups, search]);

  return (
    <DnDPanelWrapper
      open={open}
      onClose={onClose}
      title="Projetos e formulários"
      subtitle="Arraste um item (ou o projeto inteiro) para uma sessão."
      icon={LuLayoutList}
      width={"440px"}
      topOffset={topOffset}
      mobileHeightVh={42}
    >
      <div className={styles.searchWrap}>
        <SearchDynamicInputField
          value={search}
          onChange={setSearch}
          placeholder="Buscar projeto ou formulário..."
        />
      </div>

      <div className={styles.groupsList}>
        {filteredGroups.length === 0 ? (
          <EmptyStateFallback
            size="compact"
            title="Nenhum projeto ou formulário encontrado"
          />
        ) : (
          filteredGroups.map((group) => (
            <DraggableProjectCard
              key={group.projectId}
              group={group}
              renderAssignment={renderAssignment}
              isFullyAssigned={fullyAssignedProjectIds.has(group.projectId)}
            />
          ))
        )}
      </div>
    </DnDPanelWrapper>
  );
};

export default SessionAssignableSidebar;
