import React from "react";
import { LuListTodo, LuPlus } from "react-icons/lu";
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
import ContentSection from "@/shared/components/composition/section/ContentSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ChecklistField from "@/features/tasks/components/fields/ChecklistField";
import MuiDatePicker from "@/shared/mui/components/picker/MuiDatePicker";
import { taskPriorityFilterOptions } from "@/features/tasks/constants/task-priority.map";
import { useCreatePersonalTask } from "@/features/tasks/contexts/CreatePersonalTaskContext";
import { useCreatePersonalTaskBehavior } from "@/features/tasks/hooks/useCreatePersonalTaskBehavior";
import type { TaskPriority } from "@/features/tasks/types/task.types";
import styles from "./CreatePersonalTaskFloatingPanel.module.scss";

interface CreatePersonalTaskPanelBodyProps {
  onClose: () => void;
}

const CreatePersonalTaskPanelBody: React.FC<CreatePersonalTaskPanelBodyProps> = ({ onClose }) => {
  const { methods, submit, isSubmitting } = useCreatePersonalTaskBehavior({ onDone: onClose });

  return (
    <BaseForm methods={methods} onSubmit={submit} className={styles.form}>
      <FloatingPanelHeader
        title="Nova tarefa pessoal"
        icon={LuListTodo}
        subtitle="Só você vê essa tarefa — conclusão sempre manual."
        onClose={onClose}
      />

      <FloatingPanelContent>
        <CustomWrapper fullHeight={false}>
          <ContentSection title="Detalhes">
            <div className={styles.fields}>
              <FormField name="title" controller>
                {({ field, fieldState }) => (
                  <FormInputField
                    id="create-personal-task-title"
                    placeholder="Ex: Revisar critérios de avaliação"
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
                    id="create-personal-task-description"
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
                      id="create-personal-task-priority"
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
            </div>
          </ContentSection>
        </CustomWrapper>

        <CustomWrapper fullHeight={false}>
          <ContentSection title="Checklist" description="Opcional — subitens dessa tarefa.">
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
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button leftIcon={LuPlus} onClick={methods.handleSubmit(submit)} loading={isSubmitting}>
          Criar tarefa
        </Button>
      </FloatingPanelFooter>
    </BaseForm>
  );
};

const CreatePersonalTaskFloatingPanel: React.FC = () => {
  const { isOpen, close } = useCreatePersonalTask();

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={close} height="100%" size="sm" overflow="hidden">
      <CreatePersonalTaskPanelBody onClose={close} />
    </BaseFloatingPanel>
  );
};

export default CreatePersonalTaskFloatingPanel;
