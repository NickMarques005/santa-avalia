import { useCallback, useEffect, useRef, useState } from "react";
import { useFormGlobalSettings } from "@/app/contexts/global/app/form/FormGlobalSettingsContext";
import { useLocation } from "react-router-dom";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { flushScreenshot } from "@/app/stores/form-builder/actions/persistence.actions";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import useNow from "@/shared/hooks/time/now/useNow";
import useFormsPresence from "@/features/form-builder/services/useFormsPresence.api";
import type { AvatarGroupMember } from "@/shared/types/components/avatar.types";

const BUILDER_PATH_PREFIX = CompleteBuildFormPaths.ROOT.replace(":id", "");
const SESSION_TTL_MS = 30 * 60_000;

// Pedido de fechar vindo da confirmação de saída do builder (FormBuilderExitGuard), consumido na transição.
let closeRequested = false;
export const requestFormSessionClose = (): void => {
  closeRequested = true;
};

export type FormSessionSaveState = "saving" | "saved" | "error" | "idle";

function savedLabel(lastSavedAt: string, now: number): string {
  const minutes = Math.floor((now - new Date(lastSavedAt).getTime()) / 60_000);
  if (minutes < 1) return "Salvo agora";
  if (minutes < 60) return `Salvo há ${minutes} min`;
  if (minutes < 600) return `Salvo há ${Math.floor(minutes / 60)} h`;
  const rel = formatRelativeTimeFromNow(lastSavedAt);
  return `Salvo ${rel.charAt(0).toLowerCase()}${rel.slice(1)}`;
}

/**
 * Sessão de "formulário aberto" — o form que o store do builder ainda guarda depois que o usuário sai dele
 * (uma por vez, porque o store só tem um form). Decide visibilidade, status do salvamento, quem aparece nos
 * avatares e as ações; a UI só renderiza.
 *
 * Regras: some dentro do builder; ao sair, segue a preferência `formSessionOnExit` (perguntar no painel de
 * saída do builder, manter ou fechar); "fechar" limpa o store do builder, mas só depois de salvar tudo e do screenshot pendente; a sessão expira 30 min fora do
 * builder, nunca com alteração não salva.
 */
export function useOpenFormSession() {
  const { pathname } = useLocation();
  const { user } = useUser();
  const { navigateToBuildFormRoot } = useFormBuilderNavigation();

  const formId = useFormBuilderStore((s) => s.formData?.id ?? null);
  const type = useFormBuilderStore((s) => s.formData?.type ?? null);
  const title = useFormBuilderStore((s) => s.formData?.title ?? "");
  const updatedAt = useFormBuilderStore((s) => s.formData?.updatedAt ?? null);
  const isSaving = useFormBuilderStore((s) => s.ui.isSaving);
  const hasError = useFormBuilderStore((s) => !!s.ui.error);
  const hasUnsaved = useFormBuilderStore((s) => s.ui.hasUnsavedChanges);
  const lastSavedAt = useFormBuilderStore((s) => s.getLastSavedAt()) ?? updatedAt;
  const saveChanges = useFormBuilderStore((s) => s.saveChanges);
  const reset = useFormBuilderStore((s) => s.reset);

  const { settings } = useFormGlobalSettings();
  const onExit = settings?.formSessionOnExit ?? "ask";

  const inBuilder = pathname.startsWith(BUILDER_PATH_PREFIX);
  const visible = !!user && !!formId && !inBuilder;
  // closing = fechar assim que não houver nada a salvar.
  const [closing, setClosing] = useState(false);
  const wasInBuilder = useRef(inBuilder);

  useEffect(() => {
    if (wasInBuilder.current === inBuilder) return;
    wasInBuilder.current = inBuilder;
    const close = !inBuilder && (onExit === "close" || closeRequested);
    closeRequested = false;
    setClosing(close);
  }, [inBuilder, onExit]);

  // Expira 30 min depois de sair do builder (mesmo escondido) — nunca com alteração não salva.
  useEffect(() => {
    if (!visible || hasUnsaved || isSaving) return;
    const id = setTimeout(() => setClosing(true), SESSION_TTL_MS);
    return () => clearTimeout(id);
  }, [visible, hasUnsaved, isSaving, formId]);

  const isSingle = type === "single";
  // O próprio usuário nunca está na lista: o pill só aparece fora do builder.
  const presence = useFormsPresence(visible && !isSingle ? [formId] : []);
  const now = useNow(60_000);

  const saveState: FormSessionSaveState =
    hasUnsaved && hasError && !isSaving
      ? "error"
      : isSaving || hasUnsaved
        ? "saving"
        : lastSavedAt
          ? "saved"
          : "idle";

  const statusLabel = {
    error: "Alterações não salvas",
    saving: "Salvando…",
    saved: lastSavedAt ? savedLabel(lastSavedAt, now) : "",
    idle: "Sem alterações",
  }[saveState];

  const members: AvatarGroupMember[] = isSingle
    ? user
      ? [{ id: user.id, name: user.name, avatar: user.avatar }]
      : []
    : (presence[formId ?? ""] ?? []).map((a) => ({ id: a.id, name: a.name, avatar: a.avatar ?? undefined }));

  const pendingSave = saveState === "saving" || saveState === "error";

  // Fechar nunca descarta: espera o salvamento (com erro, o pill fica até o "tentar de novo" dar certo) e o
  // screenshot pendente (o reset descartaria a captura de um banner/tema recém-trocado).
  useEffect(() => {
    if (!closing || pendingSave) return;
    let cancelled = false;
    void flushScreenshot().then(() => {
      // A captura pode ter disparado um save: o efeito roda de novo quando ele terminar.
      if (cancelled || useFormBuilderStore.getState().ui.hasUnsavedChanges) return;
      setClosing(false);
      if (formId) reset();
    });
    return () => {
      cancelled = true;
    };
  }, [closing, pendingSave, formId, reset]);

  const open = useCallback(() => formId && navigateToBuildFormRoot(formId), [formId, navigateToBuildFormRoot]);
  const retry = useCallback(() => void saveChanges().catch(() => {}), [saveChanges]);
  const close = useCallback(() => setClosing(true), []);

  return {
    visible: visible && !(closing && !pendingSave),
    session: formId ? { formId, type, title, lastSavedAt } : null,
    saveState,
    statusLabel,
    people: { label: isSingle ? "Feito por você" : "Membros no form", members },
    open,
    retry: saveState === "error" ? retry : undefined,
    close: saveState === "saving" || saveState === "error" ? undefined : close,
  };
}

export default useOpenFormSession;
