import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { LuArrowRight, LuCircleAlert, LuTriangleAlert } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import {
  READINESS_FIX_LABEL,
  getReadinessFixPath,
} from "@/features/events/helpers/eventReadinessFix.helper";
import styles from "./EventPublishBlockersPanel.module.scss";
import { EventPublishBlockersPanelProps } from "./types";

// Quantos nomes de itens afetados mostrar por pendência antes de "e mais N".
const VISIBLE_ITEMS = 5;

// Pendências que impedem a publicação (blockers do backend), agrupadas por tipo, cada uma com o
// botão que leva para onde corrigir. Substitui o toast do "primeiro motivo" — o organizador vê tudo
// que falta de uma vez. Warnings (recomendações) aparecem embaixo e não bloqueiam.
const EventPublishBlockersPanel: React.FC<EventPublishBlockersPanelProps> = ({
  isOpen,
  onClose,
  eventId,
  readiness,
  onRecheck,
  isRechecking,
}) => {
  const navigate = useNavigate();

  const { blockers, warnings } = useMemo(() => {
    const issues = readiness?.issues ?? [];
    return {
      blockers: issues.filter((i) => i.severity === "blocker"),
      warnings: issues.filter((i) => i.severity === "warning"),
    };
  }, [readiness]);

  const goToFix = (path: string) => {
    onClose();
    navigate(path);
  };

  const subtitle =
    blockers.length === 0
      ? "Tudo certo — pode publicar."
      : blockers.length === 1
        ? "1 pendência impede a publicação."
        : `${blockers.length} pendências impedem a publicação.`;

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="sm" hasOverlay maxHeight="85vh">
      <FloatingPanelHeader
        title="Ainda não dá para publicar"
        subtitle={subtitle}
        onClose={onClose}
        icon={LuCircleAlert}
      />

      <FloatingPanelContent>
        <div className={styles.body}>
          {blockers.length > 0 && (
            <ul className={styles.issueList}>
              {blockers.map((issue) => {
                const items = issue.meta.items ?? [];
                const total = issue.meta.count ?? items.length;
                const hiddenCount = Math.max(0, total - Math.min(items.length, VISIBLE_ITEMS));
                return (
                  <li key={issue.code} className={styles.issue}>
                    <div className={styles.issueText}>
                      <span className={styles.issueMessage}>{issue.message}</span>
                      {items.length > 0 && (
                        <ul className={styles.itemList}>
                          {items.slice(0, VISIBLE_ITEMS).map((item) => (
                            <li key={item.id} className={styles.item}>
                              {item.name}
                              {item.detail && <span className={styles.itemDetail}> — {item.detail}</span>}
                            </li>
                          ))}
                          {hiddenCount > 0 && (
                            <li className={styles.itemMore}>e mais {hiddenCount}…</li>
                          )}
                        </ul>
                      )}
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      scheme="neutral"
                      rightIcon={LuArrowRight}
                      onClick={() => goToFix(getReadinessFixPath(eventId, issue.meta.fixTarget))}
                    >
                      {READINESS_FIX_LABEL[issue.meta.fixTarget]}
                    </Button>
                  </li>
                );
              })}
            </ul>
          )}

          {warnings.length > 0 && (
            <div className={styles.warnings}>
              <span className={styles.warningsTitle}>
                <LuTriangleAlert size={14} aria-hidden /> Recomendações (não bloqueiam)
              </span>
              <ul className={styles.warningsList}>
                {warnings.map((warning) => (
                  <li key={warning.code}>{warning.message}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Fechar
        </Button>
        <Button type="button" onClick={onRecheck} loading={isRechecking} disabled={isRechecking}>
          Verificar novamente
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default EventPublishBlockersPanel;
