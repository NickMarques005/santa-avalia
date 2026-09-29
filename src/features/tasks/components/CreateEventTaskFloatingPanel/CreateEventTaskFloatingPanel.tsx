import React from "react";
import { LuCalendarClock, LuPlus } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import FormSelectField from "@/shared/components/controls/input/FormSelectField";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import MuiDatePicker from "@/shared/mui/components/picker/MuiDatePicker";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ChecklistField from "@/features/tasks/components/fields/ChecklistField";
import AssigneesField from "@/features/tasks/components/fields/AssigneesField";
import { taskPriorityFilterOptions } from "@/features/tasks/constants/task-priority.map";
import { useCreateEventTask } from "@/features/tasks/contexts/CreateEventTaskContext";
import { useCreateEventTaskBehavior } from "@/features/tasks/hooks/useCreateEventTaskBehavior";
import type { TaskPriority } from "@/features/tasks/types/task.types";
import styles from "./CreateEventTaskFloatingPanel.module.scss";

const relatedTypeOptions = [
  { value: "form" as const, label: "Formulário" },
  { value: "form-builder" as const, label: "Construtor (template)" },
];

interface CreateEventTaskPanelBodyProps {
  eventId: string | null;
  onClose: () => void;
}

const CreateEventTaskPanelBody: React.FC<CreateEventTaskPanelBodyProps> = ({
  eventId,
  onClose,
}) => {
  const {
    methods,
    submit,
    isSubmitting,
    eventOptions,
    isLoadingEvents,
    projectOptions,
    isLoadingProjects,
    isEventLocked,
    selectedEventId,
    formOptions,
    isLoadingForms,
    templateFormOptions,
    isLoadingTemplateForms,
  } = useCreateEventTaskBehavior({ eventId, onDone: onClose });

  const scope = methods.watch("scope");
  const relatedType = methods.watch("relatedType");
  const relatedOptions =
    relatedType === "form-builder" ? templateFormOptions : formOptions;
  const isLoadingRelatedOptions =
    relatedType === "form-builder" ? isLoadingTemplateForms : isLoadingForms;

  return (
    <BaseForm methods={methods} onSubmit={submit} className={styles.form}>
      <FloatingPanelHeader
        title="Nova tarefa de evento"
        icon={LuCalendarClock}
        subtitle="Visível pra equipe do evento — quem for assignee pode concluir por todos."
        onClose={onClose}
      />

      <FloatingPanelContent>
        <CustomWrapper fullHeight={false}>
          <ContentSection title="Detalhes">
            <div className={styles.fields}>
              {!isEventLocked && (
                <FormField name="eventId" controller>
                  {({ field, fieldState }) => (
                    <div>
                      <label className={styles.fieldLabel}>Evento</label>
                      <ComboBox
                        options={eventOptions}
                        placeholder="Selecione o evento"
                        initialSelected={
                          field?.value ? [field.value as string] : []
                        }
                        onChange={(selected) =>
                          field?.onChange(selected[0] ?? "")
                        }
                        isLoading={isLoadingEvents}
                        size="sm"
                      />
                      {fieldState?.error?.message && (
                        <span className={styles.fieldLabel}>
                          {fieldState.error.message}
                        </span>
                      )}
                    </div>
                  )}
                </FormField>
              )}

              <FormField name="scope" controller>
                {({ field }) => (
                  <div>
                    <label className={styles.fieldLabel}>Escopo</label>
                    <div className={styles.scopeToggle}>
                      <Button
                        type="button"
                        scheme={
                          field?.value === "event" ? "primary" : "neutral"
                        }
                        variant={
                          field?.value === "event" ? "filled" : "outline"
                        }
                        size="sm"
                        onClick={() => field?.onChange("event")}
                      >
                        Evento
                      </Button>
                      <Button
                        type="button"
                        scheme={
                          field?.value === "project" ? "primary" : "neutral"
                        }
                        variant={
                          field?.value === "project" ? "filled" : "outline"
                        }
                        size="sm"
                        onClick={() => field?.onChange("project")}
                        disabled={!selectedEventId}
                      >
                        Projeto específico
                      </Button>
                    </div>
                  </div>
                )}
              </FormField>

              {scope === "project" && (
                <FormField name="projectId" controller>
                  {({ field, fieldState }) => (
                    <div>
                      <label className={styles.fieldLabel}>Projeto</label>
                      <ComboBox
                        options={projectOptions}
                        placeholder="Selecione o projeto"
                        initialSelected={
                          field?.value ? [field.value as string] : []
                        }
                        onChange={(selected) =>
                          field?.onChange(selected[0] ?? undefined)
                        }
                        isLoading={isLoadingProjects}
                        size="sm"
                      />
                      {fieldState?.error?.message && (
                        <span className={styles.fieldLabel}>
                          {fieldState.error.message}
                        </span>
                      )}
                    </div>
                  )}
                </FormField>
              )}

              <FormField name="relatedType" controller>
                {({ field }) => (
                  <div>
                    <label className={styles.fieldLabel}>
                      Relacionar a (opcional)
                    </label>
                    <SelectDropdown
                      options={relatedTypeOptions}
                      selected={field?.value}
                      showClearOption
                      clearOptionLabel="Nenhum"
                      onChange={(value) => {
                        field?.onChange(value);
                        methods.setValue("relatedId", undefined);
                        methods.setValue("relatedLabel", undefined);
                      }}
                      placeholder="Nenhum"
                      size="sm"
                    />
                  </div>
                )}
              </FormField>

              {relatedType && (
                <FormField name="relatedId" controller>
                  {({ field }) => (
                    <div>
                      <label className={styles.fieldLabel}>
                        {relatedType === "form-builder"
                          ? "Template"
                          : "Formulário do evento"}
                      </label>
                      <ComboBox
                        options={relatedOptions}
                        placeholder="Selecione"
                        initialSelected={
                          field?.value ? [field.value as string] : []
                        }
                        onChange={(selected) => {
                          const selectedId = selected[0];
                          field?.onChange(selectedId ?? undefined);
                          const option = relatedOptions.find(
                            (o) => o.value === selectedId,
                          );
                          methods.setValue("relatedLabel", option?.label);
                        }}
                        isLoading={isLoadingRelatedOptions}
                        size="sm"
                      />
                    </div>
                  )}
                </FormField>
              )}

              <FormField name="title" controller>
                {({ field, fieldState }) => (
                  <FormInputField
                    id="create-event-task-title"
                    placeholder="Ex: Revisar avaliadores das disciplinas"
                    value={(field?.value as string) ?? ""}
                    onChange={field?.onChange}
                    onBlur={field?.onBlur}
                    errorMessage={fieldState?.error?.message}
                    showTitle
                    title="Título"
                    required
                    theme="default"
                    showErrorBalloon={false}
                  />
                )}
              </FormField>

              <FormField name="description" controller>
                {({ field, fieldState }) => (
                  <FormTextAreaField
                    id="create-event-task-description"
                    value={(field?.value as string) ?? ""}
                    onChange={(e) => field?.onChange(e?.target?.value ?? e)}
                    onBlur={field?.onBlur}
                    placeholder="Descreva a tarefa (opcional)"
                    rows={3}
                    maxLength={2000}
                    showCharCount
                    showTitle
                    label="Descrição"
                    theme="default"
                    errorMessage={fieldState?.error?.message}
                  />
                )}
              </FormField>

              <div className={styles.row}>
                <FormField name="priority" controller>
                  {({ field }) => (
                    <FormSelectField
                      id="create-event-task-priority"
                      value={(field?.value as string) ?? "medium"}
                      onChange={(e) =>
                        field?.onChange(e.target.value as TaskPriority)
                      }
                      options={taskPriorityFilterOptions}
                      showTitle
                      title="Prioridade"
                      theme="default"
                    />
                  )}
                </FormField>

                <FormField name="dueDate" controller>
                  {({ field }) => (
                    <MuiDatePicker
                      showTitle
                      title="Prazo"
                      value={(field?.value as string) ?? null}
                      onChange={field?.onChange}
                    />
                  )}
                </FormField>
              </div>
            </div>
          </ContentSection>
        </CustomWrapper>

        <CustomWrapper fullHeight={false}>
          <ContentSection
            title="Responsáveis pela conclusão"
            description="Sempre validados contra os membros do evento — qualquer um pode concluir por todos."
          >
            <FormField name="assignees" controller>
              {({ field }) => (
                <AssigneesField
                  eventId={selectedEventId}
                  value={field?.value ?? []}
                  onChange={field?.onChange ?? (() => {})}
                />
              )}
            </FormField>
          </ContentSection>
        </CustomWrapper>

        <CustomWrapper fullHeight={false}>
          <ContentSection
            title="Checklist"
            description="Opcional — subitens dessa tarefa."
          >
            <FormField name="checklist" controller>
              {({ field }) => (
                <ChecklistField
                  value={field?.value ?? []}
                  onChange={field?.onChange ?? (() => {})}
                  allowCheck={false}
                />
              )}
            </FormField>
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
          Cancelar
        </Button>
        <Button
          leftIcon={LuPlus}
          onClick={methods.handleSubmit(submit)}
          loading={isSubmitting}
        >
          Criar tarefa
        </Button>
      </FloatingPanelFooter>
    </BaseForm>
  );
};

const CreateEventTaskFloatingPanel: React.FC = () => {
  const { isOpen, eventId, close } = useCreateEventTask();

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={close}
      height="100%"
      maxHeight={"680px"}
      size="sm"
      overflow="hidden"
    >
      <CreateEventTaskPanelBody
        key={eventId ?? "picker"}
        eventId={eventId}
        onClose={close}
      />
    </BaseFloatingPanel>
  );
};

export default CreateEventTaskFloatingPanel;
