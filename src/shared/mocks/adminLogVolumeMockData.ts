import { LogVolumeData } from "@/shared/types/features/logs/log-volume.types";

export const mockLogVolumeData: LogVolumeData = {
  last24h: [
    { label: "00h", error: 0, warn: 1, info: 4,  debug: 2 },
    { label: "02h", error: 1, warn: 0, info: 3,  debug: 1 },
    { label: "04h", error: 0, warn: 2, info: 2,  debug: 0 },
    { label: "06h", error: 2, warn: 1, info: 6,  debug: 3 },
    { label: "08h", error: 1, warn: 3, info: 11, debug: 5 },
    { label: "10h", error: 4, warn: 5, info: 18, debug: 8 },
    { label: "12h", error: 6, warn: 4, info: 22, debug: 10 },
    { label: "14h", error: 3, warn: 6, info: 19, debug: 7 },
    { label: "16h", error: 8, warn: 7, info: 25, debug: 9 },
    { label: "18h", error: 5, warn: 4, info: 17, debug: 6 },
    { label: "20h", error: 2, warn: 3, info: 10, debug: 4 },
    { label: "22h", error: 1, warn: 1, info: 6,  debug: 2 },
  ],
  last7days: [
    { label: "seg", error: 3,  warn: 5,  info: 28, debug: 12 },
    { label: "ter", error: 7,  warn: 9,  info: 41, debug: 18 },
    { label: "qua", error: 2,  warn: 4,  info: 33, debug: 14 },
    { label: "qui", error: 11, warn: 14, info: 52, debug: 21 },
    { label: "sex", error: 5,  warn: 8,  info: 45, debug: 17 },
    { label: "sáb", error: 1,  warn: 2,  info: 14, debug: 6  },
    { label: "dom", error: 0,  warn: 1,  info: 8,  debug: 3  },
  ],
  last30days: [
    { label: "S1", error: 8,  warn: 16, info: 94,  debug: 38 },
    { label: "S2", error: 14, warn: 22, info: 138, debug: 55 },
    { label: "S3", error: 6,  warn: 11, info: 102, debug: 41 },
    { label: "S4", error: 19, warn: 28, info: 161, debug: 63 },
    { label: "S5", error: 9,  warn: 15, info: 117, debug: 47 },
  ],
};