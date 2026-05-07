import { SystemOverviewData } from "@/shared/types/features/system/system-overview.types";

export const mockSystemOverviewData: SystemOverviewData = {
  status: "healthy",
  statusLabel: "Sistema operando normalmente",
  uptime: 99.8,
  errorRate: 0.3,
  lastUpdated: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
  metrics: [
    {
      key: "logs",
      label: "Logs gerados",
      value: "384",
      changePct: 18,
      trend: "up",
      positiveIsGood: true,
    },
    {
      key: "errorRate",
      label: "Taxa de erro",
      value: "0.3%",
      changePct: 12,
      trend: "down",
      positiveIsGood: false,
      sparkPoints: [1.2, 0.9, 1.4, 1.1, 0.8, 0.6, 0.5, 0.4, 0.3],
    },
    {
      key: "storage",
      label: "Armazenamento usado",
      value: "138 MB",
      changePct: 2,
      trend: "up",
      positiveIsGood: false, // ← corrigido: armazenamento subindo é ruim
      capacity: {
        used: 138,
        total: 2048,
        unit: "MB",
      },
    },
  ],
};
