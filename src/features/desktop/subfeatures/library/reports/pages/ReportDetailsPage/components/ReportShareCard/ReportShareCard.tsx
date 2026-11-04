import React from "react";
import clsx from "clsx";
import { LuBan, LuLink, LuLock, LuShare2 } from "react-icons/lu";
import styles from "./ReportShareCard.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { formatScheduledDateTime } from "@/shared/utils/date/formatDate";
import { canShareReport } from "@/features/reports/hooks/useReportActions";
import useRevokeReportShareLink from "@/features/reports/services/useRevokeReportShareLink.api";
import type { ReportShareItem } from "@/features/reports/services/useListReportShares.api";
import type { ReportItem, ReportShareStatus } from "@/features/reports/types/report.types";

const MAX_VISIBLE_LINKS = 4;

const SHARE_STATUS_LABEL: Record<ReportShareStatus, string> = {
  active: "Ativo",
  used: "Limite atingido",
  expired: "Expirado",
  revoked: "Revogado",
};

const describeAccess = (share: ReportShareItem) => {
  const count = share.accessCount;
  const accesses = `${count} ${count === 1 ? "acesso" : "acessos"}`;
  return share.maxAccesses ? `${accesses} de ${share.maxAccesses}` : accesses;
};

interface ReportShareCardProps {
  report: ReportItem;
  shares: ReportShareItem[] | undefined;
  isLoading: boolean;
  onCreate: () => void;
}

const ReportShareCard: React.FC<ReportShareCardProps> = ({ report, shares, isLoading, onCreate }) => {
  const { success, error } = useRequestToast();
  const { mutate: revoke, isPending: isRevoking, variables } = useRevokeReportShareLink({
    onSuccess: () => success("Link revogado. Ele não funciona mais."),
    onError: (err) => error(err.message || "Não foi possível revogar o link."),
  });

  const shareable = canShareReport(report);
  const visible = (shares ?? []).slice(0, MAX_VISIBLE_LINKS);
  const hidden = (shares?.length ?? 0) - visible.length;

  const renderBody = () => {
    if (!shareable) {
      return (
        <p className={styles.locked}>
          <LuLock size={16} aria-hidden />
          {report.restrictedSelfService
            ? "Relatórios de geração restrita não podem ser compartilhados."
            : "Só relatórios salvos na biblioteca podem ser compartilhados por link."}
        </p>
      );
    }

    return (
      <>
        {isLoading ? (
          <div className={styles.loading} role="status" aria-live="polite">
            <BaseLoader size={22} color="#999" />
          </div>
        ) : visible.length === 0 ? (
          <p className={styles.hint}>Nenhum link criado. Gere um link para quem não tem conta ou acesso ao evento.</p>
        ) : (
          <ul className={styles.list}>
            {visible.map((share) => (
              <li key={share.id} className={styles.item}>
                <span className={clsx(styles.itemIcon, share.status === "active" && styles.itemIconActive)}>
                  <LuLink size={14} aria-hidden />
                </span>
                <div className={styles.itemText}>
                  <span className={clsx(styles.itemStatus, share.status === "active" && styles.itemStatusActive)}>
                    {SHARE_STATUS_LABEL[share.status]}
                  </span>
                  <span className={styles.itemMeta}>
                    {share.status === "active"
                      ? `Até ${formatScheduledDateTime(share.expiresAt)}`
                      : share.createdAt
                        ? `Criado ${formatScheduledDateTime(share.createdAt)}`
                        : ""}
                    {" · "}
                    {describeAccess(share)}
                  </span>
                </div>
                {share.status === "active" && (
                  <Button
                    scheme="danger"
                    variant="ghost"
                    size="sm"
                    leftIcon={LuBan}
                    loading={isRevoking && variables?.shareId === share.id}
                    onClick={() => revoke({ reportId: share.reportId, shareId: share.id })}
                  >
                    Revogar
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}

        {hidden > 0 && <p className={styles.hint}>+{hidden} {hidden === 1 ? "link anterior" : "links anteriores"}.</p>}

        <Button scheme="neutral" variant="outline" leftIcon={LuLink} onClick={onCreate}>
          Gerar novo link
        </Button>
        <p className={styles.hint}>Por segurança, o endereço do link só aparece uma vez, na hora em que ele é criado.</p>
      </>
    );
  };

  return (
    <PageSectionCard title="Compartilhar" icon={LuShare2} hasDivider={false}>
      <div className={styles.body}>{renderBody()}</div>
    </PageSectionCard>
  );
};

export default ReportShareCard;
