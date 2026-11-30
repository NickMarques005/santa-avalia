import React from "react";
import { LuClipboardList, LuFileText, LuLink } from "react-icons/lu";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelToolbar from "@/shared/components/overlay/floating-panel/FloatingPanelToolbar";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import ResourceToolbar from "@/shared/components/composition/toolbar/ResourceToolbar";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useLinkProjectForms } from "@/features/events/subfeatures/edit/contexts/LinkProjectFormsContext";
import { useLinkProjectFormsBehavior } from "@/features/form/hooks/useLinkProjectFormsBehavior";
import styles from "./LinkProjectFormsFloatingPanel.module.scss";

// "Vincular Formulário" (lado Projeto) — lista todos os forms do evento,
// draft ou published (busca server-side), travando quem já está vinculado
// a este projeto — um form pode estar vinculado a vários projetos ao mesmo
// tempo, só não pode se repetir no mesmo projeto. Desabilitado inteiro se
// o projeto já está publicado (o backend também recusa; o gate aqui só evita a chamada e explica).
const LinkProjectFormsFloatingPanel: React.FC = () => {
  const { isOpen, project, close } = useLinkProjectForms();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  const {
    availableForms,
    alreadyLinkedIds,
    isLoadingForms,
    selectedIds,
    toggle,
    submit,
    isSubmitting,
    reset,
    isPublished,
    search,
    onSearchChange,
  } = useLinkProjectFormsBehavior({ eventId, project, onDone: close });

  const handleClose = () => {
    reset();
    close();
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      height="100%"
      size="md"
      overflow="hidden"
    >
      <FloatingPanelHeader
        title="Vincular formulário"
        icon={LuClipboardList}
        subtitle={
          project
            ? `Selecione os formulários a vincular a "${project.name}".`
            : undefined
        }
        onClose={handleClose}
      />

      {!isPublished && (
        <FloatingPanelToolbar>
          <ResourceToolbar
            searchValue={search}
            onSearchChange={onSearchChange}
            searchPlaceholder="Buscar formulários..."
          />
        </FloatingPanelToolbar>
      )}

      <FloatingPanelContent>
        <CustomWrapper padding="1rem" variant="outlined" fullHeight={false} >
          {isPublished ? (
            <p className={styles.disabledNotice}>
              Este projeto já está publicado — despublique-o para vincular novos
              formulários.
            </p>
          ) : isLoadingForms ? (
            <BaseLoader size={24} color="#999" />
          ) : availableForms.length === 0 ? (
            <EmptyStateFallback
              title="Nenhum formulário encontrado"
              description="Nenhum formulário corresponde à busca."
            />
          ) : (
            <div className={styles.formList}>
              {availableForms.map((form) => {
                const alreadyLinked = alreadyLinkedIds.has(form.id);
                const hint = alreadyLinked
                  ? "Já vinculado"
                  : !form.isPublished
                    ? "Rascunho"
                    : undefined;
                return (
                  <CheckboxRow
                    key={form.id}
                    id={`link-project-form-${form.id}`}
                    label={form.title}
                    hint={hint}
                    checked={alreadyLinked || selectedIds.has(form.id)}
                    disabled={alreadyLinked}
                    onChange={() => toggle(form.id)}
                    avatarFallbackIcon={LuFileText}
                    avatarThemeColor={
                      form.theme?.color
                        ? getThemeColor(form.theme.color)
                        : "#94a3b8"
                    }
                  />
                );
              })}
            </div>
          )}
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={handleClose}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={LuLink}
          onClick={submit}
          loading={isSubmitting}
          disabled={isPublished || selectedIds.size === 0}
        >
          Vincular
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default LinkProjectFormsFloatingPanel;
