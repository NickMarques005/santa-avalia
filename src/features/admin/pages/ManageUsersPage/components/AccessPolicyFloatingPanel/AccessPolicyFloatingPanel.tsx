import React from "react";
import { LuShieldCheck, LuShieldOff } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import TagBatchInput from "@/shared/components/controls/input/TagBatchInput";
import SettingsCheckboxMatrix, { SettingsCheckboxMatrixRow } from "@/shared/components/composition/settings/SettingsCheckboxMatrix";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import { APP_ROLE_KEYS, ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import { AccessPolicyColumn, useAccessPolicyPanel } from "../../hooks/useAccessPolicyPanel";
import type { AccessPolicyFloatingPanelProps } from "./types";
import styles from "./AccessPolicyFloatingPanel.module.scss";

const COLUMNS: { key: AccessPolicyColumn; label: string }[] = [
  { key: "signUp", label: "Criar conta" },
  { key: "signIn", label: "Entrar" },
  { key: "approval", label: "Aprovação" },
];

const AccessPolicyFloatingPanel: React.FC<AccessPolicyFloatingPanelProps> = ({ isOpen, onClose }) => {
  const panel = useAccessPolicyPanel(isOpen, onClose);
  const { policy, draft, isSaving } = panel;

  const rows: SettingsCheckboxMatrixRow<AccessPolicyColumn>[] = APP_ROLE_KEYS.map((role) => ({
    key: role,
    title: ROLE_LABELS[role],
    description: role === "administrador" ? "Aprovação sempre exigida" : undefined,
    cells: Object.fromEntries(
      COLUMNS.map(({ key }) => [
        key,
        {
          checked: panel.isChecked(key, role),
          onChange: (checked: boolean) => panel.toggle(key, role, checked),
          disabled: isSaving || panel.isLocked(key, role),
        },
      ]),
    ),
  }));

  return (
    <>
      <BaseFloatingPanel
        isOpen={isOpen}
        onClose={isSaving ? undefined : onClose}
        size="md"
        hasOverlay
        overlayDismissible={!isSaving}
      >
        <FloatingPanelHeader
          title="Regras de acesso"
          subtitle="Quem precisa de e-mail institucional"
          icon={LuShieldCheck}
          onClose={onClose}
          actionsDisabled={isSaving}
        />

        <FloatingPanelContent>
          {/* Carregando: o texto fixo já aparece e só o que vem da API vira skeleton, na mesma altura. */}
          <div className={styles.body} aria-busy={!policy}>
            <section className={styles.section}>
              <span className={styles.sectionTitle}>Domínios institucionais</span>
              {policy ? (
                <p className={styles.sectionText}>
                  {textHighlight(`@${policy.defaultDomain} sempre vale (padrão do servidor). Adicione outros domínios, exatos: subdomínios não contam.`, [`@${policy.defaultDomain}`])}
                </p>
              ) : (
                <div className={styles.textSkeleton}>
                  <SkeletonBox height={12} radius={4} />
                  <SkeletonBox width="60%" height={12} radius={4} />
                </div>
              )}
              {policy ? (
                <TagBatchInput
                  id="access-policy-domains"
                  staged={draft.extraDomains}
                  onAddStaged={panel.addDomain}
                  onRemoveStaged={panel.removeDomain}
                  placeholder="Ex.: universidade.edu.br (Enter para adicionar)"
                  maxTagLength={120}
                />
              ) : (
                <SkeletonBox height={56} radius="0.75rem" />
              )}
            </section>

            <section className={styles.section}>
              <span className={styles.sectionTitle}>Exigências para e-mails externos</span>
              <p className={styles.sectionText}>
                Marque o que exige e-mail institucional em cada cargo. Em &quot;Aprovação&quot;, a conta externa nasce
                aguardando um administrador. Mudanças valem a partir do próximo login: sessões abertas continuam.
              </p>
              <SettingsCheckboxMatrix columns={COLUMNS} rows={rows} ariaLabel="Exigir e-mail institucional" loading={!policy} />
            </section>
          </div>
        </FloatingPanelContent>

        <FloatingPanelFooter>
          <Button type="button" onClick={onClose} disabled={isSaving} size="md" radius="pill" scheme="neutral" variant="outline">
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={panel.save}
            disabled={!policy || !panel.isDirty}
            loading={isSaving && !panel.confirmOpen}
            size="md"
            radius="pill"
            scheme="admin"
            variant="filled"
          >
            Salvar
          </Button>
        </FloatingPanelFooter>
      </BaseFloatingPanel>

      <ConfirmationFloatingPanel
        isOpen={panel.confirmOpen}
        onClose={panel.closeConfirm}
        onConfirm={panel.persist}
        isLoading={isSaving}
        title="Liberar sem aprovação?"
        description={textHighlight(
          `Qualquer pessoa com e-mail externo poderá criar conta e entrar como ${panel.releasedApprovalLabel} sem passar pela aprovação de um administrador.`,
          [panel.releasedApprovalLabel],
        )}
        confirmText="Liberar e salvar"
        cancelText="Voltar"
        danger
        icon={LuShieldOff}
        iconSize={32}
      />
    </>
  );
};

export default AccessPolicyFloatingPanel;
