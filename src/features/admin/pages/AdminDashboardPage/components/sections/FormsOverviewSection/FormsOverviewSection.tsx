import React from "react";
import { LuFileText, LuRadio } from "react-icons/lu";
import { useGetAdminFormsOverview } from "@/features/admin/services/dashboard/adminDashboard.api";
import styles from "./FormsOverviewSection.module.scss";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Acervo de formulários (sempre tem dado) + faixa "Agora" quando há evento/apresentação em andamento. */
const FormsOverviewSection: React.FC = () => {
  const { data: response } = useGetAdminFormsOverview();
  const data = response?.data;
  if (!data) return null;

  const segments = [
    { key: "single", label: "Biblioteca", value: data.byType.single, className: styles.segSingle },
    { key: "event", label: "Eventos", value: data.byType.event, className: styles.segEvent },
    { key: "presentation", label: "Apresentações", value: data.byType.presentation, className: styles.segPresentation },
  ];

  const liveWhere = data.live
    ? [
        data.live.events > 0 && plural(data.live.events, "evento", "eventos"),
        data.live.presentations > 0 && plural(data.live.presentations, "apresentação", "apresentações"),
      ]
        .filter(Boolean)
        .join(" e ")
    : "";

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <LuFileText size={20} />
        </div>
        <div className={styles.headerText}>
          <h3 className={styles.title}>Formulários</h3>
          <p className={styles.subtitle}>Acervo da plataforma</p>
        </div>
      </div>

      {data.live && (
        <div className={styles.liveStrip}>
          <LuRadio size={13} />
          <span>
            <strong>Agora:</strong> {data.live.forms} em uso em {liveWhere}
            {data.live.events > 0 && ` · ${data.live.responseRate}% respondido`}
          </span>
        </div>
      )}

      <div className={styles.mainStat}>
        <span className={styles.mainValue}>{data.total}</span>
        <span className={styles.mainLabel}>
          {data.total === 0
            ? "nenhum formulário criado ainda"
            : `formulários · +${data.createdLast30Days} nos últimos 30 dias`}
        </span>
      </div>

      {data.total > 0 && (
        <div className={styles.distribution}>
          <div className={styles.track}>
            {segments.map(
              (segment) =>
                segment.value > 0 && (
                  <div
                    key={segment.key}
                    className={segment.className}
                    style={{ flexGrow: segment.value }}
                  />
                ),
            )}
          </div>
          <div className={styles.legend}>
            {segments.map((segment) => (
              <span key={segment.key} className={styles.legendItem}>
                <i className={segment.className} />
                {segment.label} <strong>{segment.value}</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className={styles.insights}>
        <div className={styles.insight}>
          <span className={`${styles.insightValue} ${data.staleDrafts > 0 ? styles.warn : ""}`}>
            {data.staleDrafts}
          </span>
          <span className={styles.insightLabel}>rascunhos parados há +30 dias</span>
        </div>
        <div className={styles.insightDivider} />
        <div className={styles.insight}>
          <span className={`${styles.insightValue} ${data.trashExpiringSoon > 0 ? styles.warn : ""}`}>
            {data.trashExpiringSoon}
          </span>
          <span className={styles.insightLabel}>saem da lixeira em 7 dias</span>
        </div>
        <div className={styles.insightDivider} />
        <div className={styles.insight}>
          <span className={styles.insightValue}>{data.templates}</span>
          <span className={styles.insightLabel}>modelos disponíveis</span>
        </div>
      </div>
    </div>
  );
};

export default FormsOverviewSection;
