import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";

export const ADMIN_ACTIVITY_NOW_MOCK = new Date("2026-05-02T18:00:00.000Z");

export type UserActivityEventType = "login" | "form_edit" | "event_work";

export interface UserActivityRecord {
    userId: string;
    eventType: UserActivityEventType;
    occurredAt: string;
}

function hoursAgo(h: number): string {
    return new Date(ADMIN_ACTIVITY_NOW_MOCK.getTime() - h * 3_600_000).toISOString();
}

function daysAgo(d: number, hour = 10): string {
    const dt = new Date(ADMIN_ACTIVITY_NOW_MOCK);
    dt.setUTCDate(dt.getUTCDate() - d);
    dt.setUTCHours(hour, 0, 0, 0);
    return dt.toISOString();
}

let _uid = 1;
const uid = () => `u-${String((_uid++ % 15) + 1).padStart(2, "0")}`;

const mk = (
    occurredAt: string,
    eventType: UserActivityEventType,
): UserActivityRecord => ({ userId: uid(), eventType, occurredAt });

export const userActivityMock: Record<TimelinePeriodKey, UserActivityRecord[]> = {
    last24h: [
        ...Array.from({ length: 5  }, (_, i) => mk(hoursAgo(23 - i * 4), "login")),
        ...Array.from({ length: 8  }, (_, i) => mk(hoursAgo(20 - i * 2), "login")),
        ...Array.from({ length: 6  }, (_, i) => mk(hoursAgo(18 - i * 2), "form_edit")),
        ...Array.from({ length: 4  }, (_, i) => mk(hoursAgo(14 - i * 3), "event_work")),
        ...Array.from({ length: 3  }, (_, i) => mk(hoursAgo(6  - i    ), "form_edit")),
    ],

    last7days: [
        // 6 dias atrás
        ...Array.from({ length: 5  }, (_, i) => mk(daysAgo(6, 8 + i),  "login")),
        ...Array.from({ length: 4  }, (_, i) => mk(daysAgo(6, 9 + i),  "form_edit")),
        ...Array.from({ length: 2  }, ()      => mk(daysAgo(6, 11),     "event_work")),
        // 5 dias
        ...Array.from({ length: 7  }, (_, i) => mk(daysAgo(5, 8 + i),  "login")),
        ...Array.from({ length: 6  }, (_, i) => mk(daysAgo(5, 9 + i),  "form_edit")),
        ...Array.from({ length: 4  }, ()      => mk(daysAgo(5, 13),     "event_work")),
        // 4 dias — pico
        ...Array.from({ length: 12 }, (_, i) => mk(daysAgo(4, 8 + i),  "login")),
        ...Array.from({ length: 10 }, (_, i) => mk(daysAgo(4, 8 + i),  "form_edit")),
        ...Array.from({ length: 7  }, ()      => mk(daysAgo(4, 11),     "event_work")),
        // 3 dias
        ...Array.from({ length: 6  }, (_, i) => mk(daysAgo(3, 9 + i),  "login")),
        ...Array.from({ length: 5  }, (_, i) => mk(daysAgo(3, 10 + i), "form_edit")),
        ...Array.from({ length: 3  }, ()      => mk(daysAgo(3, 14),     "event_work")),
        // 2 dias
        ...Array.from({ length: 8  }, (_, i) => mk(daysAgo(2, 9 + i),  "login")),
        ...Array.from({ length: 7  }, (_, i) => mk(daysAgo(2, 9 + i),  "form_edit")),
        ...Array.from({ length: 5  }, ()      => mk(daysAgo(2, 13),     "event_work")),
        // ontem
        ...Array.from({ length: 4  }, (_, i) => mk(daysAgo(1, 10 + i), "login")),
        ...Array.from({ length: 3  }, (_, i) => mk(daysAgo(1, 11 + i), "form_edit")),
        mk(daysAgo(1, 14), "event_work"),
        // hoje
        ...Array.from({ length: 5  }, (_, i) => mk(daysAgo(0, 9 + i),  "login")),
        ...Array.from({ length: 4  }, (_, i) => mk(daysAgo(0, 9 + i),  "form_edit")),
        ...Array.from({ length: 2  }, ()      => mk(daysAgo(0, 11),     "event_work")),
    ],

    last30days: [
        ...Array.from({ length: 30 }, (_, i) => {
            const d = 29 - i;
            const n = 4 + Math.round(Math.sin(i / 3.5) * 3 + (i % 4));
            return [
                ...Array.from({ length: n     }, () => mk(daysAgo(d, 9),  "login")),
                ...Array.from({ length: n - 1 }, () => mk(daysAgo(d, 11), "form_edit")),
                ...Array.from({ length: Math.max(1, Math.round(n / 3)) }, () => mk(daysAgo(d, 14), "event_work")),
            ];
        }).flat(),
    ],

    semester: [],
    year: [],
};