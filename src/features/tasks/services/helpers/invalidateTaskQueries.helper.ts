import type { QueryClient } from "@tanstack/react-query";
import type { TaskScope } from "@/features/tasks/types/task.types";

// Chamado por toda mutation de task (create/update/status/delete) — sempre
// invalida os agregados (overview/urgent/events-pending/assigned/recent-
// activity, todos baratos de refazer) mais a família de lista relevante ao
// escopo. Não tenta ser cirúrgico por assignee/eventId específico: o volume
// de tasks por usuário é pequeno o bastante pra isso não valer a
// complexidade de invalidação granular.
export function invalidateTaskQueries(
  queryClient: QueryClient,
  { scope, taskId }: { scope: TaskScope; taskId?: string },
) {
  if (scope === "personal") {
    queryClient.invalidateQueries({ queryKey: ["tasks", "mine"] });
  } else {
    queryClient.invalidateQueries({ queryKey: ["tasks", "events"] });
  }
  queryClient.invalidateQueries({ queryKey: ["tasks", "overview-summary"] });
  queryClient.invalidateQueries({ queryKey: ["tasks", "urgent"] });
  queryClient.invalidateQueries({ queryKey: ["tasks", "events-pending"] });
  queryClient.invalidateQueries({ queryKey: ["tasks", "assigned"] });
  queryClient.invalidateQueries({ queryKey: ["tasks", "recent-activity"] });
  if (taskId) {
    queryClient.invalidateQueries({ queryKey: ["tasks", "detail", taskId] });
  }
}
