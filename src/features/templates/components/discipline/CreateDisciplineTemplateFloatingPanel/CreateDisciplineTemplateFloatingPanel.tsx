import React, { useState } from "react";
import { FaGraduationCap } from "react-icons/fa6";
import { LuX } from "react-icons/lu";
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
import EventCompactPillsList from "@/features/events/components/EventCompactPillsList";
import DefaultDisciplineCard from "@/features/disciplines/components/_cards/DefaultDisciplineCard";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import BaseInputField from "@/shared/components/controls/input/BaseInputField";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FilterOption } from "@/shared/types/components/filter.types";
import { TemplateVisibility } from "@/features/templates/types/template-base.types";
import { useCreateDisciplineTemplateBehavior } from "./hooks/useCreateDisciplineTemplateBehavior";
import { CreateDisciplineTemplateFloatingPanelProps } from "./types";
import styles from "./CreateDisciplineTemplateFloatingPanel.module.scss";

const VISIBILITY_LABELS: Record<TemplateVisibility, string> = {
  personal: "Pessoal",
  shared: "Compartilhado",
  global: "Global",
};

// Cria um TemplateDiscipline a partir de uma disciplina já existente de um
// evento do usuário — POST events/:eventId/disciplines/:id/save-as-template
// (sempre personal) seguido de PATCH com os metadados escolhidos aqui e, se
// aplicável, promoção de visibilidade (ver useCreateDisciplineTemplateBehavior).
const CreateDisciplineTemplateFloatingPanel: React.FC<CreateDisciplineTemplateFloatingPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    eventSearch,
    selectedEventId,
    selectedEvent,
    handleSelectEvent,
    disciplineSearch,
    setDisciplineSearch,
    disciplines,
    isLoadingDisciplines,
    selectedDisciplineId,
    handleSelectDiscipline,
    methods,
    addTag,
    removeTag,
    isAdmin,
    canSubmit,
    isSubmitting,
    submit,
    reset,
  } = useCreateDisciplineTemplateBehavior({ onCreated: onClose });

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
    ...(isAdmin ? [{ value: "global" as const, label: VISIBILITY_LABELS.global }] : []),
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
        title="Criar Template de Disciplina"
        subtitle="Transforme uma disciplina de um dos seus eventos em um template reutilizável."
        icon={FaGraduationCap}
        onClose={handleClose}
      />

      <BaseForm methods={methods} onSubmit={submit} className={styles.form}>
        <FloatingPanelContent>
          <div className={styles.sections}>
            <ContentSection compact title="Evento de origem" description="Escolha o evento que tem a disciplina.">
              <div className={styles.searchWrapper}>
                <SearchDynamicInputField
                  placeholder="Buscar nos seus eventos..."
                  value={eventSearch.search}
                  onChange={eventSearch.setSearch}
                />
              </div>

              <div className={styles.eventsListWrapper}>
                <EventCompactPillsList
                  events={eventSearch.events}
                  selectionMode
                  selectedMap={selectedEventId ? { [selectedEventId]: true } : {}}
                  onToggleSelect={handleSelectEvent}
                  initialLoading={eventSearch.isLoading}
                  reloadLoading={eventSearch.isFetching && !eventSearch.isLoading}
                  loadMore={eventSearch.fetchNextPage}
                  hasMore={!!eventSearch.hasNextPage}
                  isLoadingMore={eventSearch.isFetchingNextPage}
                  emptyComponent={
                    <EmptyStateFallback
                      title="Nenhum evento encontrado"
                      description="Você precisa participar de pelo menos um evento com disciplinas para criar um template."
                      size="small"
                      variant="minimal"
                    />
                  }
                />
              </div>
            </ContentSection>

            <ContentSection
              compact
              title="Disciplina de origem"
              description={selectedEvent ? `Escolha a disciplina de "${selectedEvent.name}".` : "Selecione um evento acima primeiro."}
            >
              {!selectedEventId ? (
                <EmptyStateFallback
                  title="Selecione um evento"
                  description="A lista de disciplinas aparece assim que você escolher um evento."
                  size="small"
                  variant="minimal"
                />
              ) : isLoadingDisciplines ? (
                <div className={styles.stateWrapper}>
                  <BaseLoaderBox label="Carregando disciplinas" size={32} />
                </div>
              ) : disciplines.length === 0 ? (
                <EmptyStateFallback
                  title="Nenhuma disciplina encontrada"
                  description="Esse evento ainda não tem disciplinas cadastradas."
                  size="small"
                  variant="minimal"
                />
              ) : (
                <>
                  <div className={styles.searchWrapper}>
                    <SearchDynamicInputField
                      placeholder="Buscar disciplinas..."
                      value={disciplineSearch}
                      onChange={setDisciplineSearch}
                    />
                  </div>

                  <div className={styles.disciplinesGrid}>
                    {disciplines.map((discipline) => (
                      <DefaultDisciplineCard
                        key={discipline.id}
                        discipline={discipline}
                        selected={selectedDisciplineId === discipline.id}
                        onClick={() => handleSelectDiscipline(discipline.id)}
                      />
                    ))}
                  </div>
                </>
              )}
            </ContentSection>

            <CustomWrapper fullHeight={false}>
              <ContentSection compact title="Dados do template" description="Esses dados podem ser editados depois na biblioteca.">
                <FormField name="name" controller>
                  {({ field, fieldState }) => (
                    <FormInputField
                      id="create-discipline-template-name"
                      value={(field?.value as string) ?? ""}
                      onChange={field?.onChange}
                      onBlur={field?.onBlur}
                      errorMessage={fieldState?.error?.message}
                      placeholder="Selecione uma disciplina acima"
                      disabled={!selectedDisciplineId}
                      showTitle
                      title="Nome"
                      required
                      theme="default"
                      showErrorBalloon={false}
                    />
                  )}
                </FormField>

                <FormField name="description" controller>
                  {({ field, fieldState }) => (
                    <FormTextAreaField
                      id="create-discipline-template-description"
                      value={(field?.value as string) ?? ""}
                      onChange={(e) => field?.onChange(e?.target?.value ?? e)}
                      onBlur={field?.onBlur}
                      placeholder="Descreva brevemente esse template (opcional)"
                      rows={3}
                      maxLength={500}
                      showCharCount
                      disabled={!selectedDisciplineId}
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
                          disabled={!selectedDisciplineId}
                        >
                          <LuX size={11} />
                        </button>
                      </span>
                    ))}
                    {tags.length === 0 && <span className={styles.emptyHint}>Nenhuma tag</span>}
                  </div>
                  <BaseInputField
                    id="create-discipline-template-tag-input"
                    value={tagDraft}
                    placeholder="Adicionar tag e pressionar Enter"
                    disabled={!selectedDisciplineId}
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
          <Button type="button" scheme="neutral" variant="outline" onClick={handleClose} disabled={isSubmitting}>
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

export default CreateDisciplineTemplateFloatingPanel;
