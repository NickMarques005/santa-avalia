import React, { useMemo, useRef, useState } from "react";
import clsx from "clsx";
import {
  LuBan,
  LuCheck,
  LuClock,
  LuCopy,
  LuRefreshCw,
  LuSend,
  LuUserPlus,
  LuUserRoundCheck,
} from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import BaseViewNavigation from "@/shared/components/navigation/BaseViewNavigation";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";
import type { ViewMeta } from "@/app/contexts/navigation/InternalNavigationContext/types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import type { ExternalInviteScope } from "@/shared/constants/url/server/endpoints";
import {
  type CreateExternalInviteResult,
  type ExternalInvite,
  type ExternalInviteStatus,
  useCreateExternalInvite,
  useExternalInvites,
  useExternalInviteTargets,
  useRegenerateExternalInvite,
  useRevokeExternalInvite,
} from "../../services/externalInvites.api";
import ExternalInviteTargetsPicker from "./ExternalInviteTargetsPicker";
import styles from "./ExternalEvaluatorsSection.module.scss";

interface ExternalEvaluatorsSectionProps {
  scope: ExternalInviteScope;
  /** Evento/apresentação encerrado: só consulta (o backend também recusa convidar/regenerar). */
  locked?: boolean;
  /**
   * "card" (padrão): card próprio, com borda e padding. "section": só cabeçalho + conteúdo (ContentSection),
   * para quando a página já envolve a seção num wrapper — fica igual às seções vizinhas.
   */
  appearance?: "card" | "section";
}

type InviteView = "list" | "create" | "link";

const STATUS_PILL: Record<
  ExternalInviteStatus,
  { label: string; icon: React.ElementType; className: string }
> = {
  active: { label: "Ativo", icon: LuCheck, className: styles.pillActive },
  expired: { label: "Vencido", icon: LuClock, className: styles.pillExpired },
  revoked: { label: "Revogado", icon: LuBan, className: styles.pillRevoked },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const errorMessage = (error: unknown, fallback: string) =>
  error instanceof Error && error.message ? error.message : fallback;

/** Link em claro: só existe na resposta de convidar/regenerar — mostramos uma vez, com botão de copiar. */
interface LinkView {
  name: string;
  link: string;
  warnings?: CreateExternalInviteResult["warnings"];
}

/**
 * Convites de avaliador externo (magic link) — mesmo componente no EditEvent, no live e nas Configurações da
 * apresentação. Lista → Convidar → Link navegam por views dentro do próprio card (sem painel sobre painel).
 * Quem não pode gerenciar avaliações recebe 403 na listagem: a seção simplesmente não aparece.
 */
const ExternalEvaluatorsSection: React.FC<ExternalEvaluatorsSectionProps> = (
  props,
) => {
  const [linkName, setLinkName] = useState("");
  const viewMetadata = useMemo<
    Partial<Record<InviteView, ViewMeta<InviteView>>>
  >(
    () => ({
      create: {
        id: "create",
        title: "Convidar avaliador externo",
        description:
          "A pessoa recebe por e-mail um link pessoal para avaliar sem criar conta. O link vale enquanto as avaliações estiverem abertas.",
        icon: null,
      },
      link: {
        id: "link",
        title: `Link de ${linkName}`,
        description:
          "Enviamos este link por e-mail. Ele só aparece agora — se perder, gere um novo (o anterior para de funcionar).",
        icon: null,
      },
    }),
    [linkName],
  );

  return (
    <InternalNavigationProvider<InviteView>
      initialView="list"
      viewMetadata={viewMetadata}
    >
      <ExternalEvaluatorsContent {...props} onLinkName={setLinkName} />
    </InternalNavigationProvider>
  );
};

const ExternalEvaluatorsContent: React.FC<
  ExternalEvaluatorsSectionProps & { onLinkName: (name: string) => void }
> = ({ scope, locked = false, appearance = "card", onLinkName }) => {
  const { success, error } = useRequestToast();
  const { currentView, navigateTo, goBack, reset } =
    useInternalNavigation<InviteView>();
  const invitesQuery = useExternalInvites(scope);
  const createInvite = useCreateExternalInvite(scope);
  const revokeInvite = useRevokeExternalInvite(scope);
  const regenerateInvite = useRegenerateExternalInvite(scope);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [allTargets, setAllTargets] = useState(true);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [formError, setFormError] = useState<string | null>(null);
  const [linkView, setLinkView] = useState<LinkView | null>(null);
  const [toRevoke, setToRevoke] = useState<ExternalInvite | null>(null);
  // View que já terminou de entrar: o "Convidar" só volta depois que o formulário acaba de sair.
  const [settledView, setSettledView] = useState(currentView);
  const currentViewRef = useRef(currentView);
  currentViewRef.current = currentView;

  const targetsQuery = useExternalInviteTargets(
    scope,
    currentView === "create",
  );
  const projects = useMemo(
    () => targetsQuery.data?.data?.projects ?? [],
    [targetsQuery.data],
  );

  if (invitesQuery.isError) return null;
  const invites = invitesQuery.data?.data ?? [];

  const resetForm = () => {
    setName("");
    setEmail("");
    setAllTargets(true);
    setSelected(new Set());
    setFormError(null);
  };

  const cancelCreate = () => {
    resetForm();
    goBack();
  };

  /** Link sempre volta para a lista (não para o formulário já enviado). */
  const showLink = (view: LinkView) => {
    setLinkView(view);
    onLinkName(view.name);
    reset("list");
    navigateTo("link");
  };

  const toggle = (keys: string[], checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      keys.forEach((key) => (checked ? next.add(key) : next.delete(key)));
      return next;
    });

  const handleCreate = async () => {
    if (name.trim().length < 2)
      return setFormError("Informe o nome de quem vai avaliar.");
    if (!EMAIL_PATTERN.test(email.trim()))
      return setFormError(
        "Informe um e-mail válido — o link é enviado para ele.",
      );
    if (!allTargets && selected.size === 0)
      return setFormError("Escolha ao menos uma avaliação.");
    setFormError(null);

    const targets = allTargets
      ? []
      : [...selected].map((key) => {
          const [projectId, formId] = key.split(":");
          return { projectId, formId };
        });
    try {
      const response = await createInvite.mutateAsync({
        name: name.trim(),
        email: email.trim(),
        targets,
      });
      if (!response.data) return;
      resetForm();
      showLink({
        name: response.data.invite.name,
        link: response.data.link,
        warnings: response.data.warnings,
      });
    } catch (e) {
      setFormError(errorMessage(e, "Não foi possível criar o convite."));
    }
  };

  const handleRegenerate = async (invite: ExternalInvite) => {
    try {
      const response = await regenerateInvite.mutateAsync(invite.id);
      if (response.data)
        showLink({ name: invite.name, link: response.data.link });
    } catch (e) {
      error(errorMessage(e, "Não foi possível gerar um novo link."));
    }
  };

  const handleRevoke = async () => {
    if (!toRevoke) return;
    try {
      await revokeInvite.mutateAsync(toRevoke.id);
      success(
        "O link deixou de funcionar. O que já foi enviado continua valendo.",
        "Convite revogado",
      );
    } catch (e) {
      error(errorMessage(e, "Não foi possível revogar o convite."));
    } finally {
      setToRevoke(null);
    }
  };

  const copyLink = async () => {
    if (!linkView) return;
    try {
      await navigator.clipboard.writeText(linkView.link);
      success("Envie para a pessoa por onde preferir.", "Link copiado");
    } catch {
      error("Não foi possível copiar — selecione o link e copie manualmente.");
    }
  };

  const renderList = () =>
    invites.length === 0 ? (
      <EmptyStateFallback
        title="Nenhum avaliador externo"
        description="Convide alguém de última hora, com ou sem conta — quem tem conta avalia com ela."
        icon={<LuUserRoundCheck size={28} color="#bcc7d4" />}
        size="small"
        centered
      />
    ) : (
      <div className={styles.list}>
        {invites.map((invite) => {
          const pill = STATUS_PILL[invite.status];
          const active = invite.status === "active";
          return (
            <div
              key={invite.id}
              className={clsx(styles.row, !active && styles.rowInactive)}
            >
              <div className={styles.info}>
                <p className={styles.name}>
                  {invite.name}
                  <span className={clsx(styles.pill, pill.className)}>
                    <pill.icon size={12} aria-hidden="true" />
                    {pill.label}
                  </span>
                </p>
                <p className={styles.meta}>
                  {invite.email} · {invite.completedCount} enviada
                  {invite.completedCount === 1 ? "" : "s"} ·{" "}
                  {invite.accessCount} acesso
                  {invite.accessCount === 1 ? "" : "s"}
                  {invite.lastAccessAt
                    ? ` (último ${formatRelativeTimeFromNow(invite.lastAccessAt)})`
                    : ""}{" "}
                  ·{" "}
                  {invite.allTargets
                    ? "todos os projetos"
                    : `${invite.targets.length} avaliaç${invite.targets.length === 1 ? "ão" : "ões"}`}
                </p>
              </div>
              {active && !locked && (
                <div className={styles.actions}>
                  <Button
                    variant="outline"
                    scheme="neutral"
                    size="xs"
                    leftIcon={LuRefreshCw}
                    loading={
                      regenerateInvite.isPending &&
                      regenerateInvite.variables === invite.id
                    }
                    onClick={() => handleRegenerate(invite)}
                  >
                    Novo link
                  </Button>
                  <Button
                    variant="ghost"
                    scheme="danger"
                    size="xs"
                    leftIcon={LuBan}
                    onClick={() => setToRevoke(invite)}
                  >
                    Revogar
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );

  const renderCreate = () => (
    <div className={styles.form}>
      <div className={styles.fieldsRow}>
        <FormInputField
          id="external-invite-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          showTitle
          title="Nome"
          required
        />
        <FormInputField
          id="external-invite-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          showTitle
          title="E-mail"
          required
        />
      </div>
      <ExternalInviteTargetsPicker
        projects={projects}
        isLoading={targetsQuery.isLoading}
        allTargets={allTargets}
        onAllTargetsChange={setAllTargets}
        selected={selected}
        onToggle={toggle}
      />
      {formError && (
        <InfoMessage
          dismissible={false}
          variant="error"
          description={formError}
          compact
        />
      )}
      <div className={styles.footer}>
        <Button variant="outline" scheme="neutral" onClick={cancelCreate}>
          Cancelar
        </Button>
        <Button
          leftIcon={LuSend}
          loading={createInvite.isPending}
          onClick={handleCreate}
        >
          Enviar convite
        </Button>
      </div>
    </div>
  );

  const renderLink = () =>
    linkView && (
      <div className={styles.form}>
        <div className={styles.link}>{linkView.link}</div>
        {linkView.warnings && (
          <div className={styles.warnings}>
            {linkView.warnings.conflictedProjects.length > 0 && (
              <InfoMessage
                dismissible={false}
                variant="warning"
                description={`Ficaram de fora por conflito de interesse (a pessoa integra o grupo): ${linkView.warnings.conflictedProjects.join(", ")}.`}
                compact
              />
            )}
            {linkView.warnings.formsWithUpload.length > 0 && (
              <InfoMessage
                dismissible={false}
                variant="warning"
                description={`Perguntas de envio de arquivo não aparecem para externos e ficam fora da nota: ${linkView.warnings.formsWithUpload.map((form) => form.name).join(", ")}.`}
                compact
              />
            )}
            {linkView.warnings.existingAccount && (
              <InfoMessage
                dismissible={false}
                variant="default"
                description="Esse e-mail já tem conta no Santa Avalia: ao abrir o link, a pessoa entra com ela e a avaliação fica registrada na conta (sem precisar ser membro do evento)."
                compact
              />
            )}
          </div>
        )}
        <div className={styles.footer}>
          <Button variant="outline" scheme="neutral" onClick={goBack}>
            Concluir
          </Button>
          <Button leftIcon={LuCopy} onClick={copyLink}>
            Copiar link
          </Button>
        </div>
      </div>
    );

  const renderView = (view: InviteView) => {
    if (view === "create") return renderCreate();
    if (view === "link") return renderLink();
    return renderList();
  };

  const headerRight = !locked &&
    currentView === "list" &&
    settledView === "list" && (
      <Button
        variant="outline"
        scheme="neutral"
        size="sm"
        leftIcon={LuUserPlus}
        onClick={() => navigateTo("create")}
      >
        Convidar
      </Button>
    );

  const title = "Avaliadores externos";
  const description =
    "Pessoas sem conta que avaliam por um link pessoal. As notas contam na consolidação com o peso médio.";
  const body = (
    <>
      <BaseViewNavigation<InviteView>
        currentView={currentView}
        renderView={renderView}
        animationPreset="fade"
        enableOverflowHidden={false}
        useAbsolutePositioning={false}
        onExitComplete={() => setSettledView(currentViewRef.current)}
      />

      <ConfirmationFloatingPanel
        isOpen={!!toRevoke}
        onClose={() => setToRevoke(null)}
        onConfirm={handleRevoke}
        isLoading={revokeInvite.isPending}
        title="Revogar convite?"
        description={`O link de ${toRevoke?.name ?? ""} para de funcionar na hora. As avaliações que essa pessoa já enviou continuam valendo.`}
        confirmText="Revogar"
        cancelText="Cancelar"
        icon={LuBan}
        danger
      />
    </>
  );

  return appearance === "section" ? (
    <ContentSection
      title={title}
      description={description}
      headerSmallContent={headerRight}
    >
      {body}
    </ContentSection>
  ) : (
    <PageSectionCard
      title={title}
      description={description}
      headerRight={headerRight}
    >
      {body}
    </PageSectionCard>
  );
};

export default ExternalEvaluatorsSection;
