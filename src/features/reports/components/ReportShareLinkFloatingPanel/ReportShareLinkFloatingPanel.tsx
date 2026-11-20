import React, { useState } from "react";
import { LuBan, LuCheck, LuCopy, LuLink, LuX } from "react-icons/lu";
import clsx from "clsx";
import styles from "./ReportShareLinkFloatingPanel.module.scss";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { formatFullDateTime } from "@/shared/utils/date/formatDate";
import useCreateReportShareLink, {
  type CreateReportShareLinkResponse,
} from "@/features/reports/services/useCreateReportShareLink.api";
import useRevokeReportShareLink from "@/features/reports/services/useRevokeReportShareLink.api";

// Validade do magic link (RDN Relatórios §10): default 7 dias, máximo 30.
const EXPIRY_OPTIONS_DAYS = [7, 14, 30] as const;
const DEFAULT_EXPIRY_DAYS = 7;
// Cada abertura do link conta um acesso (download); ao atingir o limite o link expira. `null` = sem limite.
const ACCESS_LIMIT_OPTIONS = [null, 1, 10, 50] as const;
const accessLimitLabel = (limit: number | null) =>
  limit === null ? "Sem limite" : `${limit} ${limit === 1 ? "acesso" : "acessos"}`;

export interface ReportShareLinkFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  reportId: string | null;
  reportTitle?: string;
}

interface PanelBodyProps extends Omit<ReportShareLinkFloatingPanelProps, "isOpen"> {
  onLockChange: (locked: boolean) => void;
}

// Dentro do BaseFloatingPanel, então monta do zero a cada abertura — o link
// gerado numa abertura nunca "vaza" pra outro relatório.
const PanelBody: React.FC<PanelBodyProps> = ({ onClose, reportId, reportTitle, onLockChange }) => {
  const { success, error } = useRequestToast();
  const { copy, copied } = useCopyToClipboard();
  const [expiresInDays, setExpiresInDays] = useState<number>(DEFAULT_EXPIRY_DAYS);
  const [maxAccesses, setMaxAccesses] = useState<number | null>(null);
  const [created, setCreated] = useState<CreateReportShareLinkResponse | null>(null);

  const { mutate: createLink, isPending: isCreating } = useCreateReportShareLink({
    onSuccess: (response) => {
      const data = response.data;
      if (!data?.shareUrl) {
        error("O servidor não devolveu o link de compartilhamento.");
        return;
      }
      setCreated(data);
      // Depois de criado, o link só existe nesta tela — não deixa fechar sem querer.
      onLockChange(true);
    },
    onError: (err) => error(err.message || "Não foi possível criar o link de compartilhamento."),
  });

  const { mutate: revokeLink, isPending: isRevoking } = useRevokeReportShareLink({
    onSuccess: () => {
      success("Link revogado. Ele não funciona mais.");
      setCreated(null);
      onLockChange(false);
    },
    onError: (err) => error(err.message || "Não foi possível revogar o link."),
  });

  const handleCopy = async () => {
    if (!created) return;
    const ok = await copy(created.shareUrl);
    if (!ok) error("Não foi possível copiar o link.");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <span className={styles.headerIcon}>
          <LuLink size={22} />
        </span>
        <div className={styles.headerText}>
          <h2 className={styles.title}>Compartilhar relatório</h2>
          {reportTitle && (
            <p className={styles.subtitle} title={reportTitle}>
              {reportTitle}
            </p>
          )}
        </div>
        <IconToggleButton
          icon={LuX}
          iconSize={20}
          ariaLabel="Fechar"
          onClick={onClose}
          variant="glass"
          radius="circle"
          disabled={isCreating || isRevoking}
        />
      </header>

      <div className={styles.body}>
        {created ? (
          <>
            <p className={styles.text}>
              Qualquer pessoa com este link pode baixar o relatório, sem precisar de login, até{" "}
              <strong>{formatFullDateTime(created.share.expiresAt)}</strong>
              {created.share.maxAccesses ? (
                <>
                  {" "}ou até <strong>{accessLimitLabel(created.share.maxAccesses)}</strong>, o que vier primeiro
                </>
              ) : null}
              .
            </p>

            <div className={styles.linkRow}>
              <input
                className={styles.linkInput}
                value={created.shareUrl}
                readOnly
                aria-label="Link de compartilhamento"
                onFocus={(event) => event.currentTarget.select()}
              />
              <Button
                scheme="primary"
                variant="filled"
                leftIcon={copied ? LuCheck : LuCopy}
                onClick={handleCopy}
              >
                {copied ? "Copiado" : "Copiar"}
              </Button>
            </div>

            <p className={styles.warning}>
              Guarde este link agora: por segurança ele não pode ser exibido de novo depois que você
              fechar esta janela.
            </p>

            <div className={styles.actions}>
              <Button
                scheme="danger"
                variant="ghost"
                leftIcon={LuBan}
                loading={isRevoking}
                onClick={() => revokeLink({ reportId: created.share.reportId, shareId: created.share.id })}
              >
                Revogar link
              </Button>
              <Button scheme="neutral" variant="outline" onClick={onClose}>
                Concluir
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className={styles.text}>
              Gere um link público para quem não tem conta ou acesso ao evento. Você pode revogá-lo
              a qualquer momento.
            </p>

            <div className={styles.field}>
              <span className={styles.caption}>Validade do link</span>
              <div className={styles.chips} role="radiogroup" aria-label="Validade do link">
                {EXPIRY_OPTIONS_DAYS.map((days) => (
                  <button
                    key={days}
                    type="button"
                    role="radio"
                    aria-checked={expiresInDays === days}
                    className={clsx(styles.chip, expiresInDays === days && styles.chipActive)}
                    onClick={() => setExpiresInDays(days)}
                  >
                    {days} dias
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.field}>
              <span className={styles.caption}>Limite de acessos</span>
              <div className={styles.chips} role="radiogroup" aria-label="Limite de acessos">
                {ACCESS_LIMIT_OPTIONS.map((limit) => (
                  <button
                    key={limit ?? "none"}
                    type="button"
                    role="radio"
                    aria-checked={maxAccesses === limit}
                    className={clsx(styles.chip, maxAccesses === limit && styles.chipActive)}
                    onClick={() => setMaxAccesses(limit)}
                  >
                    {accessLimitLabel(limit)}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.actions}>
              <Button scheme="neutral" variant="ghost" onClick={onClose} disabled={isCreating}>
                Cancelar
              </Button>
              <Button
                scheme="primary"
                variant="filled"
                leftIcon={LuLink}
                loading={isCreating}
                disabled={!reportId}
                onClick={() => reportId && createLink({ reportId, expiresInDays, maxAccesses: maxAccesses ?? undefined })}
              >
                Gerar link
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Só relatórios `persisted` e não `restrictedSelfService` chegam aqui (o
// backend também bloqueia — RDN §10/§5.1), então a UI que abre este painel já
// filtra isso.
const ReportShareLinkFloatingPanel: React.FC<ReportShareLinkFloatingPanelProps> = (props) => {
  const [isLocked, setIsLocked] = useState(false);

  return (
    <BaseFloatingPanel
      isOpen={props.isOpen}
      onClose={props.onClose}
      size="sm"
      overlayDismissible={!isLocked}
    >
      <PanelBody
        onClose={props.onClose}
        reportId={props.reportId}
        reportTitle={props.reportTitle}
        onLockChange={setIsLocked}
      />
    </BaseFloatingPanel>
  );
};

export default ReportShareLinkFloatingPanel;
