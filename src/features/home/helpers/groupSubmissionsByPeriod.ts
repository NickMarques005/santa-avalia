import { MONTH_LABELS, WEEKDAY_LABELS } from "@/shared/constants/labels/default-period.labels";
import { SubmissionRecord, SubmissionChartPoint } from "@/shared/types/features/evaluation/evaluation-submission.types";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";

/**
 * Formata dia/mês sem zero à esquerda no mês: "1/11", "15/3"
 * Label curto para não poluir o eixo X nos 30 dias.
 */
function formatDayLabel(date: Date): string {
    return `${date.getUTCDate()}/${date.getUTCMonth() + 1}`;
}

/**
 * Agrupa registros brutos em pontos de gráfico de acordo com o período.
 * Todos os buckets são pré-populados com zero para garantir eixo X completo.
 * A janela de tempo é calculada retroativamente a partir de `now`.
 *
 * Em produção, `now` será `new Date()`. Em desenvolvimento usa NOW_MOCK
 * para que os registros do mock caiam nos buckets corretos.
 */
export function groupSubmissionsByPeriod(
    records: SubmissionRecord[],
    period: TimelinePeriodKey,
    now: Date = new Date(),
): SubmissionChartPoint[] {
    const buckets = new Map<string, number>();

    /* ── Pré-popula buckets em ordem correta ─────────────────────────── */
    switch (period) {

        case "last24h": {
            // 24 buckets horários: "00h", "01h" ... "23h" em ordem de agora-23h até agora
            for (let i = 23; i >= 0; i--) {
                const dt = new Date(now.getTime() - i * 60 * 60 * 1000);
                const label = `${String(dt.getUTCHours()).padStart(2, "0")}h`;
                buckets.set(label, 0);
            }
            break;
        }

        case "last7days": {
            // 7 buckets: "Sex 28/2", "Sáb 1/3" ... até hoje
            for (let i = 6; i >= 0; i--) {
                const dt = new Date(now);
                dt.setUTCDate(dt.getUTCDate() - i);
                const label = `${WEEKDAY_LABELS[dt.getUTCDay()]} ${dt.getUTCDate()}/${dt.getUTCMonth() + 1}`;
                buckets.set(label, 0);
            }
            break;
        }

        case "last30days": {
            // 30 buckets diários: "5/2", "6/2" ... até hoje
            for (let i = 29; i >= 0; i--) {
                const dt = new Date(now);
                dt.setUTCDate(dt.getUTCDate() - i);
                buckets.set(formatDayLabel(dt), 0);
            }
            break;
        }

        case "semester": {
            // 6 buckets mensais retroativos: "Set", "Out" ... até mês atual
            for (let i = 5; i >= 0; i--) {
                const dt = new Date(now);
                dt.setUTCMonth(dt.getUTCMonth() - i);
                buckets.set(MONTH_LABELS[dt.getUTCMonth()], 0);
            }
            break;
        }

        case "year": {
            // 12 buckets mensais fixos: Jan → Dez
            Object.values(MONTH_LABELS).forEach((m) => buckets.set(m, 0));
            break;
        }
    }

    /* ── Distribui cada registro no bucket correto ───────────────────── */
    for (const record of records) {
        const date = new Date(record.submittedAt);
        let key: string;

        switch (period) {

            case "last24h": {
                key = `${String(date.getUTCHours()).padStart(2, "0")}h`;
                break;
            }

            case "last7days": {
                key = `${WEEKDAY_LABELS[date.getUTCDay()]} ${date.getUTCDate()}/${date.getUTCMonth() + 1}`;
                break;
            }

            case "last30days": {
                key = formatDayLabel(date);
                break;
            }

            case "semester":
            case "year": {
                key = MONTH_LABELS[date.getUTCMonth()];
                break;
            }
        }

        if (buckets.has(key)) {
            buckets.set(key, (buckets.get(key) ?? 0) + 1);
        }
    }

    return Array.from(buckets.entries()).map(([label, submissions]) => ({
        label,
        submissions,
    }));
}