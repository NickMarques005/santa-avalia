import { SubmissionTimelineResponse } from "@/shared/types/features/evaluation/evaluation-submission.types";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";

export const ADMIN_NOW_MOCK = new Date("2026-05-02T18:00:00.000Z");

function hoursAgo(h: number): string {
    return new Date(ADMIN_NOW_MOCK.getTime() - h * 60 * 60 * 1000).toISOString();
}

function daysAgo(d: number, hour = 10): string {
    const dt = new Date(ADMIN_NOW_MOCK);
    dt.setUTCDate(dt.getUTCDate() - d);
    dt.setUTCHours(hour, 0, 0, 0);
    return dt.toISOString();
}

function monthsAgo(m: number, day = 10): string {
    const dt = new Date(ADMIN_NOW_MOCK);
    dt.setUTCMonth(dt.getUTCMonth() - m);
    dt.setUTCDate(day);
    return dt.toISOString();
}

let seq = 1;
const id = () => `as-${String(seq++).padStart(3, "0")}`;

export const adminSubmissionTimelineMock: Record<TimelinePeriodKey, SubmissionTimelineResponse> = {
    last24h: {
        period: "last24h",
        records: [
            { id: id(), submittedAt: hoursAgo(23) },
            { id: id(), submittedAt: hoursAgo(20) },
            { id: id(), submittedAt: hoursAgo(19) },
            { id: id(), submittedAt: hoursAgo(17) },
            { id: id(), submittedAt: hoursAgo(16) },
            { id: id(), submittedAt: hoursAgo(14) },
            { id: id(), submittedAt: hoursAgo(11) },
            { id: id(), submittedAt: hoursAgo(10) },
            { id: id(), submittedAt: hoursAgo(10) },
            { id: id(), submittedAt: hoursAgo(9)  },
            { id: id(), submittedAt: hoursAgo(9)  },
            { id: id(), submittedAt: hoursAgo(8)  },
            { id: id(), submittedAt: hoursAgo(8)  },
            { id: id(), submittedAt: hoursAgo(7)  },
            { id: id(), submittedAt: hoursAgo(6)  },
            { id: id(), submittedAt: hoursAgo(4)  },
            { id: id(), submittedAt: hoursAgo(2)  },
            { id: id(), submittedAt: hoursAgo(1)  },
        ],
    },
    last7days: {
        period: "last7days",
        records: [
            { id: id(), submittedAt: daysAgo(6, 9)  },
            { id: id(), submittedAt: daysAgo(6, 14) },
            { id: id(), submittedAt: daysAgo(6, 16) },
            { id: id(), submittedAt: daysAgo(5, 10) },
            { id: id(), submittedAt: daysAgo(5, 14) },
            { id: id(), submittedAt: daysAgo(5, 17) },
            ...Array.from({ length: 11 }, (_, i) => ({ id: id(), submittedAt: daysAgo(4, 8 + i) })),
            { id: id(), submittedAt: daysAgo(3, 9)  },
            { id: id(), submittedAt: daysAgo(3, 13) },
            { id: id(), submittedAt: daysAgo(3, 16) },
            ...Array.from({ length: 8 }, (_, i) => ({ id: id(), submittedAt: daysAgo(2, 9 + i) })),
            { id: id(), submittedAt: daysAgo(1, 11) },
            { id: id(), submittedAt: daysAgo(1, 15) },
            { id: id(), submittedAt: daysAgo(0, 9)  },
            { id: id(), submittedAt: daysAgo(0, 11) },
            { id: id(), submittedAt: daysAgo(0, 14) },
        ],
    },
    last30days: {
        period: "last30days",
        records: [
            ...Array.from({ length: 5  }, (_, i) => ({ id: id(), submittedAt: daysAgo(29 - i, 10) })),
            ...Array.from({ length: 10 }, (_, i) => ({ id: id(), submittedAt: daysAgo(22 - i, 10) })),
            ...Array.from({ length: 18 }, (_, i) => ({ id: id(), submittedAt: daysAgo(15 - i, 10) })),
            ...Array.from({ length: 12 }, (_, i) => ({ id: id(), submittedAt: daysAgo(7  - i, 10) })),
        ],
    },
    semester: {
        period: "semester",
        records: [
            ...Array.from({ length: 14 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(5, 10 + i) })),
            ...Array.from({ length: 26 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(4, 10 + i) })),
            ...Array.from({ length: 44 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(3, 1 + (i % 25)) })),
            ...Array.from({ length: 52 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(2, 1 + (i % 25)) })),
            ...Array.from({ length: 36 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(1, 1 + (i % 25)) })),
            ...Array.from({ length: 22 }, (_, i) => ({ id: id(), submittedAt: monthsAgo(0, 1 + (i % 6))  })),
        ],
    },
    year: {
        period: "year",
        records: [
            ...Array.from({ length: 14 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 0,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 22 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 1,  1 + (i % 25))).toISOString() })),
            ...Array.from({ length: 36 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 2,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 28 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 3,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 44 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 4,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 52 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 5,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 16 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 6,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 34 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 7,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 58 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 8,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 48 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 9,  1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 40 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 10, 1 + (i % 28))).toISOString() })),
            ...Array.from({ length: 20 }, (_, i) => ({ id: id(), submittedAt: new Date(Date.UTC(2025, 11, 1 + (i % 28))).toISOString() })),
        ],
    },
};