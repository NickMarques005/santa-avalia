import type { SystemQueueSnapshot } from "@/features/admin/types/adminOperations.types";

// Soma de todas as filas: a página mostra só o total, não uma tabela por fila.
export const sumQueues = (queues: SystemQueueSnapshot[]) =>
  queues.reduce(
    (total, queue) => ({
      waiting: total.waiting + queue.waiting,
      active: total.active + queue.active,
      delayed: total.delayed + queue.delayed,
      failed: total.failed + queue.failed,
    }),
    { waiting: 0, active: 0, delayed: 0, failed: 0 },
  );
