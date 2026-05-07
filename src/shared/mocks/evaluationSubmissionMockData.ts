import { SubmissionTimelineResponse } from "@/shared/types/features/evaluation/evaluation-submission.types";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";

/**
 * Data de referência fixa para o mock.
 * O groupSubmissionsByPeriod usa `new Date()` como "agora" —
 * definindo isso aqui garantimos que os registros caiam nos buckets corretos.
 * Ao conectar ao backend real, isso deixa de existir.
 */
export const NOW_MOCK = new Date("2026-03-06T18:00:00.000Z");

/** Atalho para gerar um ISO string N horas antes do NOW_MOCK */
function hoursAgo(h: number): string {
    return new Date(NOW_MOCK.getTime() - h * 60 * 60 * 1000).toISOString();
}

/** Atalho para gerar um ISO string N dias antes do NOW_MOCK */
function daysAgo(d: number, hour = 10): string {
    const dt = new Date(NOW_MOCK);
    dt.setUTCDate(dt.getUTCDate() - d);
    dt.setUTCHours(hour, 0, 0, 0);
    return dt.toISOString();
}

/** Atalho para gerar um ISO string N meses antes do NOW_MOCK */
function monthsAgo(m: number, day = 10): string {
    const dt = new Date(NOW_MOCK);
    dt.setUTCMonth(dt.getUTCMonth() - m);
    dt.setUTCDate(day);
    return dt.toISOString();
}

let seq = 1;
const id = () => `s-${String(seq++).padStart(3, "0")}`;

/**
 * Simula GET /submissions?period=...
 * Cada registro tem apenas id + submittedAt — exatamente o que o backend retorna.
 * O agrupamento e os labels são feitos no frontend por groupSubmissionsByPeriod.
 */
export const submissionTimelineMock: Record<TimelinePeriodKey, SubmissionTimelineResponse> = {

    /* ── Últimas 24h: pico na tarde (14h–17h), baixo de madrugada ─────── */
    last24h: {
        period: "last24h",
        records: [
            // madrugada — quase nada
            { id: id(), submittedAt: hoursAgo(23) },
            // manhã — aquecendo
            { id: id(), submittedAt: hoursAgo(20) },
            { id: id(), submittedAt: hoursAgo(19) },
            { id: id(), submittedAt: hoursAgo(18) },
            { id: id(), submittedAt: hoursAgo(17) },
            { id: id(), submittedAt: hoursAgo(16) },
            // almoço — leve queda
            { id: id(), submittedAt: hoursAgo(14) },
            { id: id(), submittedAt: hoursAgo(13) },
            // tarde — pico
            { id: id(), submittedAt: hoursAgo(11) },
            { id: id(), submittedAt: hoursAgo(10) },
            { id: id(), submittedAt: hoursAgo(10) },
            { id: id(), submittedAt: hoursAgo(9)  },
            { id: id(), submittedAt: hoursAgo(9)  },
            { id: id(), submittedAt: hoursAgo(8)  },
            { id: id(), submittedAt: hoursAgo(8)  },
            { id: id(), submittedAt: hoursAgo(7)  },
            { id: id(), submittedAt: hoursAgo(7)  },
            { id: id(), submittedAt: hoursAgo(6)  },
            // noite — caindo
            { id: id(), submittedAt: hoursAgo(4)  },
            { id: id(), submittedAt: hoursAgo(3)  },
            { id: id(), submittedAt: hoursAgo(2)  },
            { id: id(), submittedAt: hoursAgo(1)  },
        ],
    },

    /* ── Últimos 7 dias: semana típica, pico na quarta e sexta ──────────── */
    last7days: {
        period: "last7days",
        records: [
            // 6 dias atrás — início fraco
            { id: id(), submittedAt: daysAgo(6, 9)  },
            { id: id(), submittedAt: daysAgo(6, 14) },
            { id: id(), submittedAt: daysAgo(6, 16) },
            // 5 dias atrás
            { id: id(), submittedAt: daysAgo(5, 10) },
            { id: id(), submittedAt: daysAgo(5, 11) },
            { id: id(), submittedAt: daysAgo(5, 15) },
            { id: id(), submittedAt: daysAgo(5, 17) },
            { id: id(), submittedAt: daysAgo(5, 18) },
            // 4 dias atrás — pico da semana
            ...Array.from({ length: 9 }, (_, i) => ({ id: id(), submittedAt: daysAgo(4, 8 + i) })),
            // 3 dias atrás
            { id: id(), submittedAt: daysAgo(3, 9)  },
            { id: id(), submittedAt: daysAgo(3, 11) },
            { id: id(), submittedAt: daysAgo(3, 14) },
            { id: id(), submittedAt: daysAgo(3, 16) },
            // 2 dias atrás — segundo pico
            ...Array.from({ length: 7 }, (_, i) => ({ id: id(), submittedAt: daysAgo(2, 9 + i) })),
            // ontem — queda de fim de semana
            { id: id(), submittedAt: daysAgo(1, 11) },
            { id: id(), submittedAt: daysAgo(1, 15) },
            // hoje
            { id: id(), submittedAt: daysAgo(0, 9)  },
            { id: id(), submittedAt: daysAgo(0, 11) },
            { id: id(), submittedAt: daysAgo(0, 14) },
        ],
    },

    /* ── Últimos 30 dias: crescimento gradual com pico no meio ──────────── */
    last30days: {
        period: "last30days",
        records: [
            // semana 1 — baixo
            ...Array.from({ length: 4 }, (_, i) => ({ id: id(), submittedAt: daysAgo(29 - i, 10) })),
            // semana 2 — crescendo
            ...Array.from({ length: 8 }, (_, i) => ({ id: id(), submittedAt: daysAgo(22 - i, 10) })),
            // semana 3 — pico
            ...Array.from({ length: 14 }, (_, i) => ({ id: id(), submittedAt: daysAgo(15 - i, 10) })),
            // semana 4 — caindo
            ...Array.from({ length: 10 }, (_, i) => ({ id: id(), submittedAt: daysAgo(7 - i, 10)  })),
        ],
    },

    /* ── Semestre: curva de bell — começo e fim baixos, meio alto ───────── */
    semester: {
        period: "semester",
        records: [
            ...Array.from({ length: 12 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(5, 10 + i) })),
            ...Array.from({ length: 22 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(4, 10 + i) })),
            ...Array.from({ length: 38 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(3, 1 + (i % 25)) })),
            ...Array.from({ length: 45 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(2, 1 + (i % 25)) })),
            ...Array.from({ length: 31 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(1, 1 + (i % 25)) })),
            ...Array.from({ length: 18 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(0, 1 + (i % 6))  })),
        ],
    },

    /* ── Ano: sazonalidade acadêmica — baixo em jan/jul, alto em nov ───── */
    year: {
        period: "year",
        records: [
            ...Array.from({ length: 12 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 0,  1 + (i % 28))).toISOString() })), // Jan
            ...Array.from({ length: 19 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 1,  1 + (i % 25))).toISOString() })), // Fev
            ...Array.from({ length: 31 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 2,  1 + (i % 28))).toISOString() })), // Mar
            ...Array.from({ length: 24 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 3,  1 + (i % 28))).toISOString() })), // Abr
            ...Array.from({ length: 38 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 4,  1 + (i % 28))).toISOString() })), // Mai
            ...Array.from({ length: 45 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 5,  1 + (i % 28))).toISOString() })), // Jun
            ...Array.from({ length: 14 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 6,  1 + (i % 28))).toISOString() })), // Jul
            ...Array.from({ length: 30 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 7,  1 + (i % 28))).toISOString() })), // Ago
            ...Array.from({ length: 52 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 8,  1 + (i % 28))).toISOString() })), // Set
            ...Array.from({ length: 44 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 9,  1 + (i % 28))).toISOString() })), // Out
            ...Array.from({ length: 36 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 10, 1 + (i % 28))).toISOString() })), // Nov
            ...Array.from({ length: 18 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 11, 1 + (i % 28))).toISOString() })), // Dez
        ],
    },
};