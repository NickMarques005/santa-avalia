import React, { useEffect, useMemo, useState } from "react";
import { LuArrowLeft, LuCheck, LuChevronRight, LuFileQuestion, LuLink } from "react-icons/lu";
import { FaRegFileAlt } from "react-icons/fa";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { getErrorMessage } from "@/shared/utils/error/getErrorMessage";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { useGetMyForms } from "@/features/form/services/useGetMyForms.api";
import { useLinkPresentationForm } from "@/features/presentations/services/presentation.api";
import { formThemeIconStyle } from "@/features/presentations/helpers/formThemeTone";
import type { PresentationProject } from "@/features/presentations/types/presentation.types";
import ProjectTargetPicker, { type ProjectTargetMode } from "./components/ProjectTargetPicker/ProjectTargetPicker";
import { isProjectLinkedTo } from "./helpers";
import type { LinkPresentationFormScope, PickedLibraryForm } from "./types";
import styles from "./LinkPresentationFormFloatingPanel.module.scss";
import { formatCount } from "@/shared/utils/string/pluralize";

interface LinkPresentationFormFloatingPanelProps {
  presentationId: string;
  /** Todos os projetos da apresentação (dados vivos — o painel deriva quem já tem cada form). */
  projects: PresentationProject[];
  /** null = fechado. */
  scope: LinkPresentationFormScope | null;
  onClose: () => void;
}

// Só forms PUBLICADOS da biblioteca do próprio usuário: o servidor copia o form para dentro da apresentação (editar o
// original depois não muda as avaliações). Uma chamada só, qualquer que seja o número de projetos.
const LinkPresentationFormFloatingPanel: React.FC<LinkPresentationFormFloatingPanelProps> = ({
  presentationId,
  projects,
  scope,
  onClose,
}) => {
  const isOpen = !!scope;
  const project = scope?.mode === "project" ? (projects.find((p) => p.id === scope.projectId) ?? null) : null;
  const isGlobal = scope?.mode === "global";

  const searchControls = useSearchInput({ debounceMs: 300 });
  const [picked, setPicked] = useState<PickedLibraryForm | null>(null);
  const [targetMode, setTargetMode] = useState<ProjectTargetMode>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [linkingId, setLinkingId] = useState<string | null>(null);
  const linkMutation = useLinkPresentationForm();
  const { success, error } = useRequestToast();

  // Cada abertura começa do passo de escolher o form.
  useEffect(() => {
    if (!scope) setPicked(null);
  }, [scope]);

  const formsQuery = useGetMyForms({
    scope: "individual",
    status: "published",
    search: searchControls.debouncedSearch.trim() || undefined,
    limit: 20,
    enabled: isOpen,
  });
  const forms = useMemo(() => formsQuery.data?.pages.flatMap((page) => page.data) ?? [], [formsQuery.data]);

  const pick = (form: PickedLibraryForm) => {
    const preselected = scope?.mode === "global" ? (scope.preselectedProjectIds ?? []) : [];
    const allPending = projects.filter((p) => !isProjectLinkedTo(p, form.id));
    const pending = allPending.filter((p) => preselected.includes(p.id));
    setPicked(form);
    // Pré-seleção que já cobre todos os pendentes é o mesmo que "todos".
    setTargetMode(pending.length && pending.length < allPending.length ? "specific" : "all");
    setSelectedIds(new Set(pending.map((p) => p.id)));
  };

  const link = async (form: PickedLibraryForm, projectIds?: string[]) => {
    setLinkingId(form.id);
    try {
      const response = await linkMutation.mutateAsync({ presentationId, formId: form.id, projectIds });
      const { linked = 0, alreadyLinked = 0 } = response.data ?? {};
      if (linked > 0) {
        const target = project ? `ao projeto ${project.name}` : `a ${formatCount(linked, "projeto", "projetos")}`;
        success(`"${form.title}" foi vinculado ${target}.`, "Formulário vinculado");
      } else if (alreadyLinked > 0) {
        success(`"${form.title}" já estava em todos os projetos escolhidos.`);
      }
      onClose();
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível vincular o formulário."));
    } finally {
      setLinkingId(null);
    }
  };

  const pendingAllCount = picked ? projects.filter((p) => !isProjectLinkedTo(p, picked.id)).length : 0;
  const submitCount = targetMode === "all" ? pendingAllCount : selectedIds.size;

  const subtitle = project
    ? `Escolha um formulário publicado da sua biblioteca para o projeto ${project.name}.`
    : picked
      ? "Escolha para quais projetos o formulário vai."
      : "Escolha um formulário publicado da sua biblioteca. Depois, para quais projetos ele vai.";

  const renderFormRow = (form: (typeof forms)[number]) => {
    const item: PickedLibraryForm = { id: form.id, title: form.title, themeColor: form.theme?.color };
    const alreadyInProject = !!project && isProjectLinkedTo(project, form.id);
    return (
      <li key={form.id} className={styles.row}>
        <span className={styles.icon} style={formThemeIconStyle(form.theme?.color)}>
          <FaRegFileAlt size={17} />
        </span>
        <span className={styles.info}>
          <span className={styles.title}>{form.title}</span>
          <span className={styles.meta}>Atualizado em {formatDateBR(form.updatedAt)}</span>
        </span>
        {isGlobal ? (
          <Button size="sm" variant="outline" scheme="neutral" rightIcon={LuChevronRight} onClick={() => pick(item)}>
            Escolher
          </Button>
        ) : alreadyInProject ? (
          <Button size="sm" variant="ghost" scheme="neutral" leftIcon={LuCheck} disabled>
            Vinculado
          </Button>
        ) : (
          <Button
            size="sm"
            leftIcon={LuLink}
            variant="outline"
            loading={linkingId === form.id}
            disabled={!!linkingId && linkingId !== form.id}
            onClick={() => project && link(item, [project.id])}
          >
            Vincular
          </Button>
        )}
      </li>
    );
  };

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="md" height="100%">
      <FloatingPanelHeader
        title={isGlobal ? "Vincular formulário aos projetos" : "Vincular formulário"}
        icon={FaRegFileAlt}
        subtitle={subtitle}
        onClose={onClose}
      />
      <FloatingPanelContent>
        {picked ? (
          <>
            <div className={styles.row}>
              <span className={styles.icon} style={formThemeIconStyle(picked.themeColor)}>
                <FaRegFileAlt size={17} />
              </span>
              <span className={styles.info}>
                <span className={styles.title}>{picked.title}</span>
                <span className={styles.meta}>Formulário escolhido</span>
              </span>
              <Button size="sm" variant="ghost" scheme="neutral" leftIcon={LuArrowLeft} onClick={() => setPicked(null)}>
                Trocar
              </Button>
            </div>
            <ProjectTargetPicker
              projects={projects}
              formId={picked.id}
              mode={targetMode}
              onModeChange={setTargetMode}
              selectedIds={selectedIds}
              onSelectedChange={setSelectedIds}
            />
          </>
        ) : (
          <>
            <InfoMessage
              variant="default"
              title="O formulário é copiado"
              description="A apresentação recebe uma cópia, a mesma para todos os projetos. Mudanças no original depois não afetam as avaliações — dá para atualizar a cópia enquanto a apresentação estiver em rascunho."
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
                icon={<LuFileQuestion />}
                title="Nenhum formulário publicado."
                description="Crie e publique um formulário em Biblioteca → Formulários para vinculá-lo aqui."
                size="small"
                variant="minimal"
              />
            ) : (
              <ul className={styles.list}>{forms.map(renderFormRow)}</ul>
            )}
            {formsQuery.hasNextPage && (
              <Button
                variant="ghost"
                scheme="neutral"
                loading={formsQuery.isFetchingNextPage}
                onClick={() => formsQuery.fetchNextPage()}
              >
                Carregar mais
              </Button>
            )}
          </>
        )}
      </FloatingPanelContent>
      {picked && (
        <FloatingPanelFooter alignment="right">
          <Button variant="ghost" scheme="neutral" onClick={onClose} disabled={!!linkingId}>
            Cancelar
          </Button>
          <Button
            leftIcon={LuLink}
            loading={!!linkingId}
            disabled={submitCount === 0}
            onClick={() => link(picked, targetMode === "all" ? undefined : [...selectedIds])}
          >
            {submitCount === 0 ? "Nenhum projeto pendente" : `Vincular a ${formatCount(submitCount, "projeto", "projetos")}`}
          </Button>
        </FloatingPanelFooter>
      )}
    </BaseFloatingPanel>
  );
};

export default LinkPresentationFormFloatingPanel;
