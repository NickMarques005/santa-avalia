import React, { useMemo, useState } from "react";
import {
  LuLink,
  LuSave,
  LuX,
  LuSettings2,
  LuUserPlus,
  LuUsers,
  LuFolder,
  LuFileText,
} from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import FloatingPanelWrapper from "@/shared/components/overlay/floating-panel/FloatingPanelWrapper";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import BaseList from "@/shared/components/display/list/BaseList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import FormSelectField from "@/shared/components/controls/input/FormSelectField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import EventMemberSearchField from "@/features/events/components/EventMemberSearchField";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import { useUnsavedChangesGuard } from "@/shared/hooks/confirmation/useUnsavedChangesGuard";
import { useAddFormAssignmentsBehavior } from "./useAddFormAssignmentsBehavior";
import FormAssignmentPairRow from "./components/FormAssignmentPairRow";
import styles from "./AddFormAssignmentsFloatingPanel.module.scss";
import { TbLinkPlus } from "react-icons/tb";

const ACCESS_MODE_OPTIONS = [
  { value: "restricted", label: "Restrito — só os avaliadores selecionados" },
  { value: "open", label: "Aberto — qualquer avaliador do evento" },
];

interface AddFormAssignmentsFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string | null;
  // Já filtrado pra fora projetos publicados (backend rejeitaria mesmo
  // assim, mas não faz sentido nem oferecer a opção aqui).
  projectOptions: { label: string; value: string }[];
}

const AddFormAssignmentsFloatingPanel: React.FC<
  AddFormAssignmentsFloatingPanelProps
> = ({ isOpen, onClose, eventId, projectOptions }) => {
  const { currentEvent } = useCurrentEditEvent();
  const eventRoleOverrides = currentEvent?.event?.settings?.roles;

  const formsQuery = useListEventForms({
    eventId,
    limit: 200,
    enabled: isOpen,
  });
  const forms = useMemo(() => formsQuery.data?.data ?? [], [formsQuery.data]);
  const formOptions = useMemo(
    () => forms.map((f) => ({ label: f.title, value: f.id })),
    [forms],
  );

  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([]);
  const [selectedFormIds, setSelectedFormIds] = useState<string[]>([]);

  const {
    pendingPairs,
    addPairs,
    removePair,
    setPairAccessMode,
    setPairRelativeWeight,
    addEvaluatorToPair,
    removeEvaluatorFromPair,
    submit,
    isSubmitting,
    reset,
  } = useAddFormAssignmentsBehavior({ eventId, onDone: onClose });

  const [configuringKey, setConfiguringKey] = useState<string | null>(null);
  const configuringPair =
    pendingPairs.find((p) => p.key === configuringKey) ?? null;

  const handleClose = () => {
    reset();
    setSelectedProjectIds([]);
    setSelectedFormIds([]);
    setConfiguringKey(null);
    onClose();
  };

  const { requestClose } = useUnsavedChangesGuard({
    hasUnsavedChanges:
      pendingPairs.length > 0 ||
      selectedProjectIds.length > 0 ||
      selectedFormIds.length > 0,
    onConfirmDiscard: handleClose,
    onCloseFallback: handleClose,
    titleMessage: "Descartar vínculos pendentes?",
    description:
      "Você tem vínculos ainda não criados. Se fechar agora, tudo será descartado.",
    cancelText: "Continuar editando",
    confirmText: "Sim, descartar",
  });

  const projectsById = useMemo(
    () => new Map(projectOptions.map((p) => [p.value, p.label])),
    [projectOptions],
  );
  const formsById = useMemo(
    () => new Map(formOptions.map((f) => [f.value, f.label])),
    [formOptions],
  );

  const handleAddPairs = () => {
    if (selectedProjectIds.length === 0 || selectedFormIds.length === 0) return;
    addPairs(
      selectedProjectIds.map((id) => ({
        id,
        name: projectsById.get(id) ?? id,
      })),
      selectedFormIds.map((id) => ({ id, title: formsById.get(id) ?? id })),
    );
    setSelectedProjectIds([]);
    setSelectedFormIds([]);
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={requestClose}
      height={"100%"}
      maxHeight={820}
      size="sm"
      overflow="hidden"
    >
      <FloatingPanelHeader
        title="Adicionar Vinculação"
        icon={LuLink}
        subtitle="Selecione projetos e formulários para criar vários vínculos de uma vez."
        onClose={requestClose}
      />

      <FloatingPanelWrapper
        overlay={
          <RetractableSidebar
            open={!!configuringPair}
            onClose={() => setConfiguringKey(null)}
            contained
            title="Configurar vínculo"
            subtitle={
              configuringPair
                ? `${configuringPair.projectName} × ${configuringPair.formTitle}`
                : undefined
            }
            icon={LuSettings2}
            footer={
              <Button
                type="button"
                width="100%"
                onClick={() => setConfiguringKey(null)}
              >
                Concluído
              </Button>
            }
          >
            {configuringPair && (
              <>
                <ContentSection
                  title="Configurações do vínculo"
                  groupIcon={LuSettings2}
                  compact
                >
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Modo de acesso</span>
                    <FormSelectField
                      id={`add-form-assignment-access-mode-${configuringPair.key}`}
                      value={configuringPair.accessMode}
                      onChange={(e) =>
                        setPairAccessMode(
                          configuringPair.key,
                          e.target.value as "restricted" | "open",
                        )
                      }
                      options={ACCESS_MODE_OPTIONS}
                    />
                  </div>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>
                      Peso relativo (opcional)
                    </span>
                    <FormInputField
                      id={`add-form-assignment-weight-${configuringPair.key}`}
                      type="number"
                      min={0}
                      max={100}
                      placeholder="Ex: 40"
                      value={configuringPair.relativeWeight}
                      onChange={(e) =>
                        setPairRelativeWeight(
                          configuringPair.key,
                          e.target.value,
                        )
                      }
                    />
                  </div>
                </ContentSection>

                <ContentSection
                  title="Adicionar avaliador"
                  groupIcon={LuUserPlus}
                  compact
                >
                  <EventMemberSearchField
                    eventId={eventId}
                    excludedIds={new Set(configuringPair.evaluators.keys())}
                    onSelect={(member) =>
                      addEvaluatorToPair(configuringPair.key, member)
                    }
                    placeholder="Buscar membro do evento..."
                    requiredPermission="canGrade"
                    eventRoleOverrides={eventRoleOverrides}
                  />
                </ContentSection>

                <ContentSection
                  title="Avaliadores designados"
                  groupIcon={LuUsers}
                  compact
                  headerSmallContent={
                    configuringPair.evaluators.size > 0 ? (
                      <span className={styles.pendingCount}>
                        {configuringPair.evaluators.size}
                      </span>
                    ) : undefined
                  }
                >
                  <BaseList
                    items={Array.from(configuringPair.evaluators.values())}
                    isEmpty={configuringPair.evaluators.size === 0}
                    emptyComponent={
                      <span className={styles.noEvaluators}>
                        Nenhum avaliador designado ainda.
                      </span>
                    }
                    gap={8}
                    renderItem={(evaluator) => (
                      <div className={styles.evaluatorRow}>
                        <AvatarWrap
                          src={evaluator.avatarUrl}
                          alt={evaluator.name}
                          icon={FaUser}
                          shape="circle"
                          size={28}
                        />
                        <span className={styles.evaluatorName}>
                          {evaluator.name}
                        </span>
                        <IconToggleButton
                          icon={LuX}
                          ariaLabel={`Remover ${evaluator.name}`}
                          variant="ghost"
                          scheme="neutral"
                          size="xs"
                          radius="circle"
                          onClick={() =>
                            removeEvaluatorFromPair(
                              configuringPair.key,
                              evaluator.userId,
                            )
                          }
                        />
                      </div>
                    )}
                  />
                </ContentSection>
              </>
            )}
          </RetractableSidebar>
        }
      >
        <FloatingPanelContent>
          <CustomWrapper padding="1rem" variant="outlined">
            <ContentSection
              title="Selecionar projetos e formulários"
              groupIcon={LuUserPlus}
            >
              <div className={styles.field}>
                <span className={styles.fieldLabel}>Projetos</span>
                <ComboBox
                  options={projectOptions}
                  initialSelected={selectedProjectIds}
                  allowMultiple
                  onChange={setSelectedProjectIds}
                  placeholder="Buscar projetos..."
                  icon={LuFolder}
                />
              </div>
              <div className={styles.field}>
                <span className={styles.fieldLabel}>Formulários</span>
                <ComboBox
                  options={formOptions}
                  initialSelected={selectedFormIds}
                  allowMultiple
                  onChange={setSelectedFormIds}
                  placeholder="Buscar formulários..."
                  isLoading={formsQuery.isLoading}
                  icon={LuFileText}
                />
              </div>
              <Button
                type="button"
                variant="outline"
                leftIcon={LuLink}
                disabled={
                  selectedProjectIds.length === 0 ||
                  selectedFormIds.length === 0
                }
                onClick={handleAddPairs}
                width="100%"
              >
                Adicionar pares à lista
              </Button>
            </ContentSection>
          </CustomWrapper>

          <CustomWrapper padding="1rem" variant="outlined">
            <ContentSection
              title="Vínculos a criar"
              groupIcon={TbLinkPlus}
              headerSmallContent={
                pendingPairs.length > 0 ? (
                  <span className={styles.pendingCount}>
                    {pendingPairs.length}
                  </span>
                ) : undefined
              }
            >
              <BaseList
                items={pendingPairs}
                isEmpty={pendingPairs.length === 0}
                emptyComponent={
                  <EmptyStateFallback
                    size="compact"
                    title="Nenhum vínculo adicionado ainda"
                    description="Selecione projetos e formulários acima e clique em “Adicionar pares à lista”."
                  />
                }
                gap={8}
                renderItem={(pair, index) => (
                  <FormAssignmentPairRow
                    index={index}
                    projectName={pair.projectName}
                    formTitle={pair.formTitle}
                    onConfigure={() => setConfiguringKey(pair.key)}
                    onRemove={() => removePair(pair.key)}
                  />
                )}
              />
            </ContentSection>
          </CustomWrapper>
        </FloatingPanelContent>
      </FloatingPanelWrapper>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={requestClose}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={LuSave}
          onClick={submit}
          loading={isSubmitting}
          disabled={pendingPairs.length === 0}
        >
          Criar {pendingPairs.length > 0 ? pendingPairs.length : ""} vínculo
          {pendingPairs.length === 1 ? "" : "s"}
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default AddFormAssignmentsFloatingPanel;
