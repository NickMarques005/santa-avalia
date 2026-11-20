import React, { useState } from "react";
import { RiFileList3Line } from "react-icons/ri";
import { LuCalendar, LuX } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import BaseForm from "@/shared/components/form/BaseForm";
import FormField from "@/shared/components/form/FormField";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import FieldGroup from "@/shared/components/composition/group/FieldGroup";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import FormSimpleItemCard from "@/features/form/components/_cards/FormSimpleItemCard";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import BaseInputField from "@/shared/components/controls/input/BaseInputField";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FilterOption } from "@/shared/types/components/filter.types";
import { TemplateVisibility } from "@/features/templates/types/template-base.types";
import { useCreateFormTemplateBehavior } from "./hooks/useCreateFormTemplateBehavior";
import { CreateFormTemplateFloatingPanelProps } from "./types";
import styles from "./CreateFormTemplateFloatingPanel.module.scss";

const VISIBILITY_LABELS: Record<TemplateVisibility, string> = {
  personal: "Pessoal",
  shared: "Compartilhado",
  global: "Global",
};

// Cria um FormTemplate a partir de um form já existente do usuário (próprio
// ou de um evento em que participa) — POST forms/:id/save-as-template
// (sempre personal) seguido de PATCH com os metadados escolhidos aqui e,
// se aplicável, promoção de visibilidade (ver useCreateFormTemplateBehavior).
const CreateFormTemplateFloatingPanel: React.FC<
  CreateFormTemplateFloatingPanelProps
> = ({ isOpen, onClose }) => {
  const {
    search,
    setSearch,
    forms,
    isLoadingForms,
    selectedFormId,
    selectedForm,
    handleSelectForm,
    methods,
    addTag,
    removeTag,
    isAdmin,
    canSubmit,
    isSubmitting,
    submit,
    reset,
  } = useCreateFormTemplateBehavior({ onCreated: onClose });

  const tags = methods.watch("tags");
  const visibility = methods.watch("visibility");

  const [tagDraft, setTagDraft] = useState("");

  const handleClose = () => {
    if (isSubmitting) return;
    reset();
    onClose();
  };

  const visibilityOptions: FilterOption<TemplateVisibility>[] = [
    { value: "personal", label: VISIBILITY_LABELS.personal },
    { value: "shared", label: VISIBILITY_LABELS.shared },
    ...(isAdmin
      ? [{ value: "global" as const, label: VISIBILITY_LABELS.global }]
      : []),
  ];

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      size="md"
      hasOverlay
      overlayDismissible={!isSubmitting}
      height="80vh"
      maxHeight="900px"
      minHeight="600px"
    >
      <FloatingPanelHeader
        title="Criar Template de Formulário"
        subtitle="Transforme um formulário que você tem acesso em um template reutilizável."
        icon={RiFileList3Line}
        onClose={handleClose}
      />

      <BaseForm methods={methods} onSubmit={submit} className={styles.form}>
        <FloatingPanelContent>
          <div className={styles.sections}>
            <ContentSection
              compact
              title="Formulário de origem"
              description="Escolha o formulário que vai virar template."
            >
              <div className={styles.searchWrapper}>
                <SearchDynamicInputField
                  placeholder="Buscar nos seus formulários..."
                  value={search}
                  onChange={setSearch}
                />
              </div>

              {isLoadingForms ? (
                <div className={styles.stateWrapper}>
                  <BaseLoaderBox label="Carregando formulários" size={32} />
                </div>
              ) : forms.length === 0 ? (
                <EmptyStateFallback
                  title="Nenhum formulário encontrado"
                  description="Você precisa ter acesso a pelo menos um formulário (próprio ou de um evento) para criar um template."
                  size="small"
                  variant="minimal"
                />
              ) : (
                <div className={styles.formsGrid}>
                  {forms.map((form) => (
                    <CardSelectWrapper
                      key={form.id}
                      id={form.id}
                      isSelected={selectedFormId === form.id}
                      onToggle={handleSelectForm}
                      accentColor="red"
                      ariaLabel={`Selecionar ${form.title}`}
                    >
                      <FormSimpleItemCard
                        id={form.id}
                        title={form.title}
                        formSnapshotUrl={form.formSnapshotUrl}
                        questionsCount={form.fieldCount}
                        formIcon={
                          form.type === "event" ? (
                            <span
                              className={styles.originBadge}
                              title={form.eventName}
                            >
                              <LuCalendar size={12} /> {form.eventName}
                            </span>
                          ) : (
                            <span className={styles.originBadge}>
                              <FaRegUser size={12} /> Individual
                            </span>
                          )
                        }
                      />
                    </CardSelectWrapper>
                  ))}
                </div>
              )}
            </ContentSection>

            <CustomWrapper fullHeight={false}>
              <ContentSection
                compact
                title="Dados do template"
                description="Esses dados podem ser editados depois na biblioteca."
              >
                <FormField name="title" controller>
                  {({ field, fieldState }) => (
                    <FormInputField
                      id="create-form-template-title"
                      value={(field?.value as string) ?? ""}
                      onChange={field?.onChange}
                      onBlur={field?.onBlur}
                      errorMessage={fieldState?.error?.message}
                      placeholder={
                        selectedForm
                          ? selectedForm.title
                          : "Selecione um formulário acima"
                      }
                      disabled={!selectedFormId}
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
                      id="create-form-template-description"
                      value={(field?.value as string) ?? ""}
                      onChange={(e) => field?.onChange(e?.target?.value ?? e)}
                      onBlur={field?.onBlur}
                      placeholder="Descreva brevemente esse template (opcional)"
                      rows={3}
                      maxLength={2000}
                      showCharCount
                      disabled={!selectedFormId}
                      showTitle
                      label="Descrição"
                      theme="default"
                      errorMessage={fieldState?.error?.message}
                    />
                  )}
                </FormField>

                <FieldGroup label="Tags">
                  <div className={styles.tagsList}>
                    {tags.map((tag) => (
                      <span key={tag} className={styles.tagChip}>
                        {tag}
                        <button
                          type="button"
                          className={styles.tagRemove}
                          onClick={() => removeTag(tag)}
                          aria-label={`Remover tag ${tag}`}
                          disabled={!selectedFormId}
                        >
                          <LuX size={11} />
                        </button>
                      </span>
                    ))}
                    {tags.length === 0 && (
                      <span className={styles.emptyHint}>Nenhuma tag</span>
                    )}
                  </div>
                  <BaseInputField
                    id="create-form-template-tag-input"
                    value={tagDraft}
                    placeholder="Adicionar tag e pressionar Enter"
                    disabled={!selectedFormId}
                    onChange={(e) => setTagDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag(tagDraft);
                        setTagDraft("");
                      }
                    }}
                  />
                </FieldGroup>

                <FieldGroup
                  label="Visibilidade"
                  hint={
                    visibility === "personal"
                      ? "Só você vê esse template."
                      : visibility === "shared"
                        ? "Qualquer usuário do app vai poder ver e usar esse template."
                        : "Destaque na biblioteca oficial, visível para todos."
                  }
                >
                  <FormField name="visibility" controller>
                    {({ field }) => (
                      <PillFilterGroup
                        options={visibilityOptions}
                        selected={field?.value as TemplateVisibility}
                        onChange={(value) => field?.onChange(value)}
                        hasSlider={false}
                      />
                    )}
                  </FormField>
                </FieldGroup>
              </ContentSection>
            </CustomWrapper>
          </div>
        </FloatingPanelContent>

        <FloatingPanelFooter>
          <Button
            type="button"
            scheme="neutral"
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={methods.handleSubmit(submit)}
            loading={isSubmitting}
            disabled={!canSubmit}
          >
            Criar template
          </Button>
        </FloatingPanelFooter>
      </BaseForm>
    </BaseFloatingPanel>
  );
};

export default CreateFormTemplateFloatingPanel;
