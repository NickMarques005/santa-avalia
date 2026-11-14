import React from "react";
import clsx from "clsx";
import { LuBot, LuCopy } from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import Button from "@/shared/components/controls/toggle/button/Button";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { formatDateTime } from "@/features/admin/helpers/formatOps";
import type { AdminLogItem } from "@/features/admin/types/adminOperations.types";
import { LOG_CATEGORY_LABEL, LOG_LEVEL_CONFIG } from "@/features/admin/pages/system/AdminSystemLogsPage/constants/adminLogs.options";
import styles from "./LogDetails.module.scss";

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const { copied, copy } = useCopyToClipboard();
  return (
    <Button variant="ghost" scheme="neutral" size="xs" leftIcon={LuCopy} onClick={() => copy(text)}>
      {copied ? "Copiado" : "Copiar"}
    </Button>
  );
};

// Tudo o que o registro guarda: mensagem inteira, dados da requisição e, nos erros, o stack trace.
const LogDetails: React.FC<{ log: AdminLogItem }> = ({ log }) => {
  const { stack, suppressedBefore, ...extra } = (log.details ?? {}) as Record<string, unknown> & {
    stack?: string;
    suppressedBefore?: number;
  };
  const extraJson = Object.keys(extra).length > 0 ? JSON.stringify(extra, null, 2) : null;
  const { request } = log;
  const level = LOG_LEVEL_CONFIG[log.level];
  const LevelIcon = level.icon;

  return (
    <div className={styles.details}>
      <div className={styles.summary}>
        <span className={styles.level} style={{ color: level.color, background: level.bg, borderColor: level.border }}>
          <LevelIcon size={13} />
          {level.label}
        </span>
        <span className={styles.category}>{LOG_CATEGORY_LABEL[log.category]}</span>
        <span className={styles.when}>{formatDateTime(log.createdAt)}</span>
      </div>

      <section className={styles.panel}>
        <header className={styles.panelHeader}>
          <span>Mensagem completa</span>
          <CopyButton text={log.message} />
        </header>
        <pre className={styles.pre}>{log.message}</pre>
        {Number(suppressedBefore) > 0 && (
          <p className={styles.note}>{suppressedBefore} ocorrências iguais foram agrupadas antes deste registro.</p>
        )}
      </section>

      <section className={styles.panel}>
        <dl className={styles.facts}>
          <dt>Ação</dt>
          <dd className={styles.mono}>{log.action}</dd>
          {request?.path && (
            <>
              <dt>Rota / Caminho</dt>
              <dd className={styles.mono}>{request.path}</dd>
            </>
          )}
          {request?.method && (
            <>
              <dt>Método HTTP</dt>
              <dd>
                <span className={styles.method}>{request.method}</span>
                {request.status ? <span className={styles.status}>{request.status}</span> : null}
              </dd>
            </>
          )}
          {request?.ip && (
            <>
              <dt>IP</dt>
              <dd className={styles.mono}>{request.ip}</dd>
            </>
          )}
          <dt>Usuário</dt>
          <dd className={styles.actor}>
            <AvatarWrap alt={log.actor?.email ?? "Sistema"} icon={log.actor?.email ? FaUser : LuBot} shape="circle" size={28} scheme="admin" />
            <span>{log.actor?.email ?? "Sistema"}</span>
          </dd>
        </dl>
      </section>

      {(stack || extraJson) && (
        <section className={styles.panel}>
          <header className={styles.panelHeader}>
            <span>{stack ? "Stack trace (resumido)" : "Detalhes"}</span>
            <CopyButton text={stack ?? extraJson ?? ""} />
          </header>
          <pre className={clsx(styles.pre, styles.mono)}>{stack ?? extraJson}</pre>
          {stack && extraJson && <pre className={clsx(styles.pre, styles.mono)}>{extraJson}</pre>}
        </section>
      )}
    </div>
  );
};

export default LogDetails;
