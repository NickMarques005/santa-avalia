import { useEffect, useMemo, useState } from "react";
import { useGetAccessPolicy } from "@/features/admin/services/accessPolicy/useGetAccessPolicy.api";
import { useUpdateAccessPolicy } from "@/features/admin/services/accessPolicy/useUpdateAccessPolicy.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { APP_ROLE_KEYS, AppRoles, ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import type { UpdateAccessPolicyPayload } from "@/shared/types/auth/accessPolicy.types";

export type AccessPolicyColumn = "signUp" | "signIn" | "approval";

const DOMAIN_REGEX = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/;
const MAX_EXTRA_DOMAINS = 20;

const EMPTY_DRAFT: UpdateAccessPolicyPayload = {
  extraDomains: [],
  signUpRequired: [],
  signInRequired: [],
  approvalRequired: ["administrador"],
};

const KEY_BY_COLUMN = {
  signUp: "signUpRequired",
  signIn: "signInRequired",
  approval: "approvalRequired",
} as const satisfies Record<AccessPolicyColumn, keyof UpdateAccessPolicyPayload>;

const withRole = (roles: AppRoles[], role: AppRoles, on: boolean): AppRoles[] =>
  APP_ROLE_KEYS.filter((r) => (r === role ? on : roles.includes(r)));

const sameDraft = (a: UpdateAccessPolicyPayload, b: UpdateAccessPolicyPayload) =>
  JSON.stringify(a) === JSON.stringify(b);

/** Rascunho das regras de acesso: espelha as travas do back (entrar ⇒ criar conta; aprovação do admin fixa). */
export const useAccessPolicyPanel = (isOpen: boolean, onClose: () => void) => {
  const { data, isLoading } = useGetAccessPolicy({ enabled: isOpen });
  const { mutateAsync, isPending } = useUpdateAccessPolicy();
  const toast = useRequestToast();
  const policy = data?.data;

  const saved = useMemo<UpdateAccessPolicyPayload>(
    () =>
      policy
        ? {
            extraDomains: policy.extraDomains,
            signUpRequired: policy.signUpRequired,
            signInRequired: policy.signInRequired,
            approvalRequired: policy.approvalRequired,
          }
        : EMPTY_DRAFT,
    [policy],
  );

  const [draft, setDraft] = useState<UpdateAccessPolicyPayload>(saved);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Recomeça do salvo a cada abertura.
  useEffect(() => {
    if (isOpen) setDraft(saved);
  }, [isOpen, saved]);

  const isChecked = (column: AccessPolicyColumn, role: AppRoles) => draft[KEY_BY_COLUMN[column]].includes(role);

  const isLocked = (column: AccessPolicyColumn, role: AppRoles) =>
    (column === "approval" && role === "administrador") || (column === "signUp" && isChecked("signIn", role));

  const toggle = (column: AccessPolicyColumn, role: AppRoles, on: boolean) =>
    setDraft((prev) => {
      const next = { ...prev, [KEY_BY_COLUMN[column]]: withRole(prev[KEY_BY_COLUMN[column]], role, on) };
      if (column === "signIn" && on) next.signUpRequired = withRole(prev.signUpRequired, role, true);
      return next;
    });

  const addDomain = (raw: string) => {
    const domain = raw.trim().toLowerCase().replace(/^@+/, "");
    if (!DOMAIN_REGEX.test(domain)) return toast.error(`"${raw}" não é um domínio válido (ex.: universidade.edu.br).`);
    if (domain === policy?.defaultDomain || draft.extraDomains.includes(domain)) return;
    if (draft.extraDomains.length >= MAX_EXTRA_DOMAINS) return toast.error(`Máximo de ${MAX_EXTRA_DOMAINS} domínios.`);
    setDraft((prev) => ({ ...prev, extraDomains: [...prev.extraDomains, domain] }));
  };

  const removeDomain = (index: number) =>
    setDraft((prev) => ({ ...prev, extraDomains: prev.extraDomains.filter((_, i) => i !== index) }));

  // Cargos que deixam de exigir aprovação: e-mail externo passa a entrar direto.
  const releasedApprovalRoles = saved.approvalRequired.filter((role) => !draft.approvalRequired.includes(role));
  const releasedApprovalLabel = releasedApprovalRoles.map((role) => ROLE_LABELS[role]).join(", ");

  const persist = async () => {
    try {
      await mutateAsync(draft);
      setConfirmOpen(false);
      onClose();
      toast.success("Regras de acesso atualizadas.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao salvar as regras de acesso.");
    }
  };

  const save = () => (releasedApprovalRoles.length > 0 ? setConfirmOpen(true) : persist());

  return {
    policy,
    draft,
    isLoading,
    isSaving: isPending,
    isDirty: !sameDraft(draft, saved),
    isChecked,
    isLocked,
    toggle,
    addDomain,
    removeDomain,
    save,
    persist,
    confirmOpen,
    closeConfirm: () => setConfirmOpen(false),
    releasedApprovalLabel,
  };
};
