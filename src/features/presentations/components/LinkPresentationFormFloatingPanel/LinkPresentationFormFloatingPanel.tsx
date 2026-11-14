import React, { useMemo, useState } from "react";
import { HiDocumentText } from "react-icons/hi2";
import { LuLink } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useGetMyForms } from "@/features/form/services/useGetMyForms.api";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { usePresentationProjectForm } from "@/features/presentations/services/presentation.api";
import type { PresentationProject } from "@/features/presentations/types/presentation.types";
import styles from "./LinkPresentationFormFloatingPanel.module.scss";

interface LinkPresentationFormFloatingPanelProps {
  presentationId: string;
  isOpen: boolean;
  /** Projetos que recebem o form — um (do card) ou todos (atalho da seção). */
  projects: PresentationProject[];
  onClose: () => void;
}

// Só forms PUBLICADOS da biblioteca do próprio usuário: o servidor copia o form para dentro
// da apresentação (editar o original depois não muda as avaliações).
const LinkPresentationFormFloatingPanel: React.FC<LinkPresentationFormFloatingPanelProps> = ({
  presentationId,
  isOpen,
  projects,
  onClose,
}) => {
  const searchControls = useSearchInput({ debounceMs: 300 });
  const [linkingId, setLinkingId] = useState<string | null>(null);
  const linkMutation = usePresentationProjectForm();
  const { success, error } = useRequestToast();

  const formsQuery = useGetMyForms({
    scope: "individual",
    status: "published",
    search: searchControls.debouncedSearch.trim() || undefined,
    limit: 20,
    enabled: isOpen,
  });
  const forms = useMemo(() => formsQuery.data?.pages.flatMap((page) => page.data) ?? [], [formsQuery.data]);

  const target = projects.length === 1 ? `ao projeto ${projects[0].name}` : `a ${projects.length} projetos`;

  const link = async (formId: string, title: string) => {
    setLinkingId(formId);
    let linked = 0;
    const failures: string[] = [];
    // Sequencial: a 1ª chamada cria a cópia e as seguintes reaproveitam a mesma (paralelo criaria cópias duplicadas).
    for (const project of projects) {
      try {
        await linkMutation.mutateAsync({ presentationId, projectId: project.id, formId, action: "link" });
        linked += 1;
      } catch (e) {
        failures.push(`${project.name}: ${e instanceof Error && e.message ? e.message : "erro"}`);
      }
    }
    setLinkingId(null);
    if (linked > 0) success(`"${title}" foi vinculado ${linked === 1 && projects.length === 1 ? target : `a ${linked} projeto(s)`}.`, "Formulário vinculado");
    if (failures.length > 0) error(failures.join(" · "));
    if (failures.length === 0) onClose();
  };

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="md" height="100%">
      <FloatingPanelHeader
        title="Vincular formulário"
        icon={HiDocumentText}
        subtitle={`Escolha um formulário publicado da sua biblioteca para vincular ${target}.`}
        onClose={onClose}
      />
      <FloatingPanelContent>
        <InfoMessage
          variant="default"
          title="O formulário é copiado"
          description="A apresentação recebe uma cópia. Mudanças no original depois não afetam as avaliações — para trocar, desvincule e vincule de novo antes de iniciar."
        />
        <SearchDynamicInputField
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar formulários..."
          inputSize="md"
          variant="filled"
        />
        {formsQuery.isLoading ? (
          <BaseLoader />
        ) : forms.length === 0 ? (
          <EmptyStateFallback
            icon={<HiDocumentText />}
            title="Nenhum formulário publicado."
            description="Crie e publique um formulário em Biblioteca → Formulários para vinculá-lo aqui."
            size="small"
            variant="minimal"
          />
        ) : (
          <ul className={styles.list}>
            {forms.map((form) => (
              <li key={form.id} className={styles.row}>
                <span className={styles.icon}>
                  <HiDocumentText />
                </span>
                <span className={styles.info}>
                  <span className={styles.title}>{form.title}</span>
                  <span className={styles.meta}>Atualizado em {formatDateBR(form.updatedAt)}</span>
                </span>
                <Button
                  size="sm"
                  leftIcon={LuLink}
                  variant="outline"
                  loading={linkingId === form.id}
                  disabled={!!linkingId && linkingId !== form.id}
                  onClick={() => link(form.id, form.title)}
                >
                  Vincular
                </Button>
              </li>
            ))}
          </ul>
        )}
        {formsQuery.hasNextPage && (
          <Button variant="ghost" scheme="neutral" loading={formsQuery.isFetchingNextPage} onClick={() => formsQuery.fetchNextPage()}>
            Carregar mais
          </Button>
        )}
      </FloatingPanelContent>
    </BaseFloatingPanel>
  );
};

export default LinkPresentationFormFloatingPanel;
