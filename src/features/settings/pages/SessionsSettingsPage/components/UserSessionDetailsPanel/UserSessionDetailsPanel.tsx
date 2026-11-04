import { FC, useEffect, useId, useRef } from "react";
import { LuCopy } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import CurrentSessionBadge from "../CurrentSessionBadge";
import UserSessionIcon from "../UserSessionIcon";
import { SessionViewModel } from "../../types";
import { SessionDetailSection, UserSessionDetailsPanelProps } from "./types";
import styles from "./UserSessionDetailsPanel.module.scss";

const buildSections = (session: SessionViewModel): SessionDetailSection[] => {
  const place: [string, string][] = [];
  if (session.city) place.push(["Cidade", session.city]);
  if (session.region) place.push(["Região", session.region]);
  if (session.country) place.push(["País", session.country]);
  if (place.length === 0) place.push(["Localização", session.locationLabel]);

  return [
    {
      title: "Dispositivo",
      rows: [
        ["Navegador", session.browserLabel],
        ["Sistema operacional", session.osLabel],
        ["Tipo de dispositivo", session.deviceTypeLabel],
      ],
    },
    {
      title: "Localização",
      rows: [...place, ["Endereço IP", session.ipLabel]],
      note: "A localização é aproximada, baseada no endereço IP.",
    },
    {
      title: "Atividade",
      rows: [
        ["Sessão iniciada em", session.signedInAbsolute],
        ["Último acesso", `${session.lastAccessAbsolute} (${session.lastAccessRelative})`],
        ...(session.expiresAbsolute ? [["Expira em", `${session.expiresAbsolute} (${session.expiresRelative})`] as [string, string]] : []),
      ],
    },
  ];
};

const UserSessionDetailsPanel: FC<UserSessionDetailsPanelProps> = ({
  session,
  onClose,
  onRevoke,
  disabled = false,
  dismissible = true,
}) => {
  const titleId = useId();
  const focusRef = useRef<HTMLDivElement>(null);
  const lastSession = useRef<SessionViewModel | null>(null);
  const { success, error } = useRequestToast();
  const isOpen = session !== null;

  // Mantém o conteúdo durante a animação de saída (a sessão some da lista ao ser encerrada).
  if (session) lastSession.current = session;
  const shown = session ?? lastSession.current;

  // Foco vai para o painel ao abrir e volta para quem abriu ao fechar.
  useEffect(() => {
    if (!isOpen) return;
    const trigger = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => focusRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      trigger?.focus?.();
    };
  }, [isOpen]);

  const copySessionId = async () => {
    if (!shown) return;
    try {
      await navigator.clipboard.writeText(shown.sessionId);
      success("O ID da sessão foi copiado para a área de transferência.", "ID copiado");
    } catch {
      error("Não foi possível copiar o ID da sessão.");
    }
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      overlayDismissible={dismissible}
      ariaLabelledBy={titleId}
    >
      <FloatingPanelHeader title="Detalhes da sessão" titleId={titleId} onClose={onClose} />

      {shown && (
        <>
          <FloatingPanelContent>
            <div ref={focusRef} tabIndex={-1} className={styles.body}>
              <div className={styles.summary}>
                <UserSessionIcon deviceType={shown.deviceType} highlighted={shown.isCurrent} />
                <div className={styles.summaryText}>
                  <div className={styles.summaryTitle}>
                    <strong>{shown.title}</strong>
                    {shown.isCurrent && <CurrentSessionBadge />}
                  </div>
                  <span className={styles.status}>
                    {shown.isActiveNow && <span className={styles.dot} aria-hidden />}
                    {shown.statusLabel}
                  </span>
                </div>
              </div>

              {buildSections(shown).map((section) => (
                <section key={section.title} className={styles.section}>
                  <h3 className={styles.sectionTitle}>{section.title}</h3>
                  <dl className={styles.list}>
                    {section.rows.map(([label, value]) => (
                      <div key={label} className={styles.item}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  {section.note && <p className={styles.note}>{section.note}</p>}
                </section>
              ))}

              <div className={styles.sessionId}>
                <span>ID da sessão</span>
                <code>{`${shown.sessionId.slice(0, 8)}…`}</code>
                <Button variant="ghost" scheme="neutral" size="sm" leftIcon={LuCopy} onClick={copySessionId}>
                  Copiar
                </Button>
              </div>

              {shown.isCurrent && (
                <InfoMessage
                  variant="default"
                  compact
                  description="Esta é a sessão que você está usando agora. Para encerrá-la, use Sair."
                />
              )}
            </div>
          </FloatingPanelContent>

          <FloatingPanelFooter>
            <Button variant="outline" scheme="neutral" size="md" onClick={onClose}>
              Fechar
            </Button>
            {!shown.isCurrent && (
              <Button variant="outline" scheme="danger" size="md" disabled={disabled} onClick={() => onRevoke(shown)}>
                Encerrar sessão
              </Button>
            )}
          </FloatingPanelFooter>
        </>
      )}
    </BaseFloatingPanel>
  );
};

export default UserSessionDetailsPanel;
