import React, { useState, useMemo } from "react";
import styles from "../EditResourcePage.module.scss";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import BaseList from "@/shared/components/display/list/BaseList";
import CompactHorizontalEvaluationCard from "@/shared/components/display/card/evaluation/CompactHorizontalEvaluationCard";
import { mockMyEvaluations } from "@/shared/mocks/myEvaluationsMockData";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  EvaluationStatusDropdownOption,
  evaluationStatusDropdownOptions,
} from "@/shared/constants/options/dropdown/evaluation/evaluationStatusDropdown.options";
import {
  evaluationResourceActionDropdownOptions,
  EvaluationResourceActionType,
} from "@/shared/constants/options/dropdown/evaluation/evaluationResourceActionDropdown.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import InfoMessageBalloon from "@/shared/components/overlay/balloon/InfoMessageBalloon";
import ResourceToolbar from "@/features/events/components/shared/ResourceToolbar";
import { FaStar } from "react-icons/fa6";
import { LuInfo } from "react-icons/lu";

const EditEvaluationResourcePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<EvaluationStatusDropdownOption>("all");
  const { isTabletSmallDown } = useResponsive();

  const filteredEvaluations = useMemo(() => {
    let filtered = mockMyEvaluations;
    if (statusFilter !== "all") {
      filtered = filtered.filter(
        (evaluation) => evaluation.status === statusFilter,
      );
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (evaluation) =>
          evaluation.title.toLowerCase().includes(query) ||
          evaluation.projectName.toLowerCase().includes(query),
      );
    }
    return filtered;
  }, [searchQuery, statusFilter]);

  const handleView = (id: string) => {
    console.log("Visualizar avaliação:", id);
  };

  const handleEdit = (id: string) => {
    console.log("Editar avaliação:", id);
  };

  const handleDelete = (id: string) => {
    console.log("Excluir avaliação:", id);
  };

  const handleAction = (action: EvaluationResourceActionType) => {
    console.log("Ação do recurso:", action);
  };

  const hasFilters = searchQuery || statusFilter !== "all";
  const groupDescription =
    "Acompanhe todas as avaliações realizadas nos projetos deste evento. Visualize o status, notas finais e informações de cada avaliação.";

  return (
    <div className={styles.pageContainer}>
      <ContentGroup
        title="Avaliações"
        description={!isTabletSmallDown ? groupDescription : undefined}
        groupIcon={<FaStar color="currentColor" />}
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
              ariaLabel="Informações sobre avaliações"
            />
          )
        }
      >
        <div className={styles.contentWrapper}>
          <ResourceToolbar
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Buscar avaliações..."
            enableResponsiveControls
            rightControls={
              <ActionDropdown<EvaluationResourceActionType>
                actions={evaluationResourceActionDropdownOptions}
                onSelect={handleAction}
                ariaLabel="Mais ações"
                iconSize={20}
              />
            }
            leftControls={
              isTabletSmallDown && (
                <SelectDropdown<EvaluationStatusDropdownOption>
                  options={evaluationStatusDropdownOptions}
                  selected={statusFilter}
                  onChange={setStatusFilter}
                  placeholder="Status"
                />
              )
            }
            bottomControls={
              !isTabletSmallDown && (
                <SelectDropdown<EvaluationStatusDropdownOption>
                  options={evaluationStatusDropdownOptions}
                  selected={statusFilter}
                  onChange={setStatusFilter}
                  placeholder="Status"
                />
              )
            }
          />

          <BaseList
            items={filteredEvaluations}
            renderItem={(evaluation) => (
              <CompactHorizontalEvaluationCard
                evaluation={evaluation}
                onClick={() => handleView(evaluation.id)}
                onView={() => handleView(evaluation.id)}
                onEdit={() => handleEdit(evaluation.id)}
                onDelete={() => handleDelete(evaluation.id)}
              />
            )}
            gap={8}
            cardClassName={styles.listCard}
            emptyWrapperClassName={styles.customEmptyWrapper}
            emptyComponent={
              <EmptyStateFallback
                icon={"✏️"}
                title={
                  hasFilters
                    ? "Nenhuma avaliação encontrada"
                    : "Nenhuma avaliação cadastrada"
                }
                description={
                  hasFilters
                    ? "Tente ajustar seus filtros de busca."
                    : "Este evento ainda não possui avaliações registradas."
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

export default EditEvaluationResourcePage;
