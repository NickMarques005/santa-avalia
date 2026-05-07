export type SystemHealthStatus = "healthy" | "warning" | "critical";

export interface SystemMetricItem {
  /** Chave identificadora da métrica */
  key: string;
  /** Label exibido no card */
  label: string;
  /** Valor principal formatado (ex: "384", "138.4 MB", "99.8%") */
  value: string;
  /** Variação percentual em relação ao período anterior */
  changePct?: number;
  /** Direção da variação */
  trend?: "up" | "down" | "stable";
  /** Se positivo é bom (ex: uptime ↑ é bom; erros ↑ é ruim) */
  positiveIsGood?: boolean;
  /** Capacidade total (para métricas com limite conhecido, ex: armazenamento) */
  capacity?: {
    used: number; // número bruto usado
    total: number; // número bruto total
    unit: string; // ex: "MB", "GB"
  };
  /** Pontos para mini sparkline (valores numéricos brutos, ordem cronológica) */
  sparkPoints?: number[];
}

export interface SystemOverviewData {
  /** Status geral do sistema */
  status: SystemHealthStatus;
  /** Texto descritivo do status */
  statusLabel: string;
  /** Métricas resumidas exibidas no card */
  metrics: SystemMetricItem[];
  /** Taxa de erro atual em % */
  errorRate: number;
  /** Uptime em % */
  uptime: number;
  /** Última atualização (ISO string) */
  lastUpdated: string;
}
