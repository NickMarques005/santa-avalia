import React from "react";
import { LuListTodo } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import FormSelectField from "@/shared/components/controls/input/FormSelectField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import ChecklistField from "@/features/tasks/components/fields/ChecklistField";
import MuiDatePicker from "@/shared/mui/components/picker/MuiDatePicker";
import AssigneesField from "@/features/tasks/components/fields/AssigneesField";
import { taskPriorityFilterOptions } from "@/features/tasks/constants/task-priority.map";
import { taskStatusFilterOptions } from "@/features/tasks/constants/task-status.map";
import { useEditTask } from "@/features/tasks/contexts/EditTaskContext";
import { useEditTaskBehavior } from "@/features/tasks/hooks/useEditTaskBehavior";
import type { ManualTask, ManualTaskStatus, TaskPriority } from "@/features/tasks/types/task.types";
import styles from "./EditTaskSidebar.module.scss";

const relatedTypeOptions = [
  { value: "form" as const, label: "Formulário" },
  { value: "form-builder" as const, label: "Construtor (template)" },
];

interface EditTaskSidebarContentProps {
  task: ManualTask;
  isOpen: boolean;
  onClose: () => void;
  onExited: () => void;
}

const EditTaskSidebarContent: React.FC<EditTaskSidebarContentProps> = ({
  task,
  isOpen,
  onClose,
  onExited,
}) => {
  const {
    methods,
    submit,
    isSubmitting,
    changeStatus,
    isChangingStatus,
    formOptions,
    isLoadingForms,
    templateFormOptions,
    isLoadingTemplateForms,
  } = useEditTaskBehavior({
    task,
    onDone: onClose,
  });

  const relatedType = methods.watch("relatedType");
  const relatedOptions =
    relatedType === "form-builder" ? templateFormOptions : formOptions;
  const isLoadingRelatedOptions =
    relatedType === "form-builder" ? isLoadingTemplateForms : isLoadingForms;

  return (
    <RetractableSidebar
      open={isOpen}
      onClose={onClose}
      onExited={onExited}
      title="Editar tarefa"
      subtitle={task.scope === "personal" ? "Tarefa pessoal" : task.event?.label}
      icon={LuListTodo}
      footer={
        <Button type="button" onClick={methods.handleSubmit(submit)} loading={isSubmitting}>
          Salvar
        </Button>
      }
    >
      <BaseForm methods={methods} onSubmit={submit}>
        <div className={styles.fields}>
          <div className={styles.section}>
            <span className={styles.sectionTitle}>Status</span>
            <FormSelectField
              id="edit-task-status"
              value={task.status}
              onChange={(e) => changeStatus(e.target.value as ManualTaskStatus)}
              options={taskStatusFilterOptions}
              disabled={isChangingStatus}
              theme="default"
            />
          </div>

          <FormField name="title" controller>
            {({ field, fieldState }) => (
              <FormInputField
                id={`edit-task-title-${task.id}`}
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
                id={`edit-task-description-${task.id}`}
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
                  id={`edit-task-priority-${task.id}`}
                  value={(field?.value as string) ?? "medium"}
                  onChange={(e) => field?.onChange(e.target.value as TaskPriority)}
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

          {task.scope !== "personal" && (
            <div className={styles.section}>
              <span className={styles.sectionTitle}>Responsáveis pela conclusão</span>
              <FormField name="assignees" controller>
                {({ field }) => (
                  <AssigneesField
                    eventId={task.eventId ?? null}
                    value={field?.value ?? []}
                    onChange={field?.onChange ?? (() => {})}
                  />
                )}
              </FormField>
            </div>
          )}

          {task.scope !== "personal" && (
            <div className={styles.section}>
              <span className={styles.sectionTitle}>Relacionar a (opcional)</span>
              <FormField name="relatedType" controller>
                {({ field }) => (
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
                )}
              </FormField>

              {relatedType && (
                <FormField name="relatedId" controller>
                  {({ field }) => (
                    <ComboBox
                      options={relatedOptions}
                      placeholder="Selecione"
                      initialSelected={field?.value ? [field.value as string] : []}
                      onChange={(selected) => {
                        const selectedId = selected[0];
                        field?.onChange(selectedId ?? undefined);
                        const option = relatedOptions.find((o) => o.value === selectedId);
                        methods.setValue("relatedLabel", option?.label);
                      }}
                      isLoading={isLoadingRelatedOptions}
                      size="sm"
                    />
                  )}
                </FormField>
              )}
            </div>
          )}

          <div className={styles.section}>
            <span className={styles.sectionTitle}>Checklist</span>
            <FormField name="checklist" controller>
              {({ field }) => (
                <ChecklistField value={field?.value ?? []} onChange={field?.onChange ?? (() => {})} />
              )}
            </FormField>
          </div>
        </div>
      </BaseForm>
    </RetractableSidebar>
  );
};

const EditTaskSidebar: React.FC = () => {
  const { isOpen, task, close, onExited } = useEditTask();

  if (!task) return null;

  return (
    <EditTaskSidebarContent key={task.id} task={task} isOpen={isOpen} onClose={close} onExited={onExited} />
  );
};

export default EditTaskSidebar;
