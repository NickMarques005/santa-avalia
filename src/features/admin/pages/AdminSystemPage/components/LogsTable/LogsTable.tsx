import React, { useState } from "react";
import clsx from "clsx";
import { LuBot, LuChevronDown, LuCopy, LuEllipsisVertical, LuHistory } from "react-icons/lu";
import { FaUser } from "react-icons/fa6";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { formatLogWhen } from "@/features/admin/helpers/formatOps";
import type { AdminLogItem } from "@/features/admin/types/adminOperations.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LOG_CATEGORY_LABEL, LOG_LEVEL_CONFIG } from "../../constants/adminLogs.options";
import styles from "./LogsTable.module.scss";

const ADMIN_CHECKBOX_COLOR = "#2563eb";
const SKELETON_ROWS = 6;

type RowAction = "toggle" | "copy";

const ROW_ACTIONS: ActionDropdownOption<RowAction>[] = [
  { value: "toggle", label: "Ver detalhes", icon: LuChevronDown },
  { value: "copy", label: "Copiar mensagem", icon: LuCopy },
];

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const { copied, copy } = useCopyToClipboard();
  return (
    <Button variant="ghost" scheme="neutral" size="xs" leftIcon={LuCopy} onClick={() => copy(text)}>
      {copied ? "Copiado" : "Copiar"}
    </Button>
  );
};

const LogDetails: React.FC<{ log: AdminLogItem }> = ({ log }) => {
  const { stack, suppressedBefore, ...extra } = (log.details ?? {}) as Record<string, unknown> & {
    stack?: string;
    suppressedBefore?: number;
  };
  const extraJson = Object.keys(extra).length > 0 ? JSON.stringify(extra, null, 2) : null;
  const { request } = log;

  return (
    <div className={styles.details}>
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
          <dd>{log.actor?.email ?? "Sistema"}</dd>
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

interface LogsTableProps {
  logs: AdminLogItem[];
  isLoading: boolean;
  hasFilters: boolean;
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  isPageFullySelected: boolean;
  onTogglePageSelection: () => void;
}

const LogsTable: React.FC<LogsTableProps> = ({
  logs,
  isLoading,
  hasFilters,
  selectedIds,
  onToggleSelect,
  isPageFullySelected,
  onTogglePageSelection,
}) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const { copy } = useCopyToClipboard();

  if (!isLoading && logs.length === 0) {
    return (
      <EmptyStateFallback
        icon={<LuHistory />}
        size="small"
        title="Nenhum registro encontrado"
        description={
          hasFilters
            ? "Nenhum registro bate com os filtros escolhidos."
            : "Ainda não há registros — erros e ações administrativas aparecem aqui."
        }
      />
    );
  }

  return (
    <div className={styles.table} role="table" aria-busy={isLoading}>
      <div className={clsx(styles.grid, styles.head)} role="row">
        <span className={styles.checkCell}>
          <DefaultCheckbox
            checked={isPageFullySelected}
            onChange={onTogglePageSelection}
            color={ADMIN_CHECKBOX_COLOR}
            size={18}
            ariaLabel="Selecionar todos da página"
          />
        </span>
        <span>Quando</span>
        <span>Nível</span>
        <span className={styles.hideTablet}>Categoria</span>
        <span>O que aconteceu</span>
        <span className={styles.hideTablet}>Quem</span>
        <span />
      </div>

      {isLoading
        ? Array.from({ length: SKELETON_ROWS }).map((_, index) => <div key={index} className={styles.skeleton} />)
        : logs.map((log) => {
            const level = LOG_LEVEL_CONFIG[log.level];
            const LevelIcon = level.icon;
            const isOpen = openId === log.id;
            const suppressed = Number((log.details as { suppressedBefore?: number } | undefined)?.suppressedBefore ?? 0);
            const toggle = () => setOpenId(isOpen ? null : log.id);

            return (
              <React.Fragment key={log.id}>
                <div
                  className={clsx(
                    styles.grid,
                    styles.row,
                    (isOpen || selectedIds.has(log.id)) && styles.rowHighlighted,
                  )}
                  style={{ "--level-color": level.bar } as React.CSSProperties}
                  role="row"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={toggle}
                  onKeyDown={(e) => {
                    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      toggle();
                    }
                  }}
                >
                  <span className={styles.checkCell}>
                    <DefaultCheckbox
                      checked={selectedIds.has(log.id)}
                      onChange={() => onToggleSelect(log.id)}
                      color={ADMIN_CHECKBOX_COLOR}
                      size={18}
                      ariaLabel="Selecionar registro"
                    />
                  </span>
                  <span className={styles.when}>{formatLogWhen(log.createdAt)}</span>
                  <span>
                    <span
                      className={styles.level}
                      style={{ color: level.color, background: level.bg, borderColor: level.border }}
                    >
                      <LevelIcon size={13} />
                      {level.label}
                    </span>
                  </span>
                  <span className={styles.hideTablet}>
                    <span className={styles.category}>{LOG_CATEGORY_LABEL[log.category]}</span>
                  </span>
                  <span className={styles.message}>
                    {suppressed > 0 && (
                      <span
                        className={styles.repeat}
                        title={`${suppressed} ocorrências iguais foram agrupadas antes deste registro`}
                      >
                        +{suppressed}
                      </span>
                    )}
                    <span className={styles.ellipsis} title={log.message}>
                      {log.message}
                    </span>
                  </span>
                  <span className={clsx(styles.who, styles.hideTablet)}>
                    <ProfileAvatar
                      size={28}
                      fallbackIcon={log.actor?.email ? FaUser : LuBot}
                      backgroundColor="#eef2ff"
                      iconColor="#6366f1"
                    />
                    <span className={styles.ellipsis} title={log.actor?.email}>
                      {log.actor?.email ?? "Sistema"}
                    </span>
                  </span>
                  <span className={styles.actions} onClick={(e) => e.stopPropagation()}>
                    <ActionDropdown
                      actions={ROW_ACTIONS}
                      onSelect={(action) => (action === "copy" ? copy(log.message) : toggle())}
                      buttonVariant="outline"
                      buttonScheme="neutral"
                      buttonSize="sm"
                      icon={LuEllipsisVertical}
                      iconSize={16}
                      ariaLabel="Ações do registro"
                      dropdownMaxWidth={200}
                      iconOnly
                      showChevron={false}
                    />
                    <LuChevronDown size={16} className={clsx(styles.chevron, isOpen && styles.chevronOpen)} />
                  </span>
                </div>
                {isOpen && <LogDetails log={log} />}
              </React.Fragment>
            );
          })}
    </div>
  );
};

export default LogsTable;
