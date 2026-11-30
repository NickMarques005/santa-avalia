import { useMemo } from "react";
import { useListEventFormAssignments } from "@/features/form/services/form-assignment/useListEventFormAssignments.api";
import type { ResourceIssueItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { getAttentionMessageText } from "@/shared/types/ui/attentionMessage.types";
import {
  computeFormLinkAttentionMessages,
  getFormLinkAttentionSeverity,
} from "../helpers/computeFormLinkAttentionMessages.helper";

// Mesmo espírito de useProjectAttentionItems: recorte pra sidebar, sem
// endpoint de issue dedicado. useListEventFormAssignments já traz
// gradedEvaluators por linha (ver FormLinksTableColumns), então dá pra
// derivar isso sem N+1 — só limita a 25 entradas.
export function useMissingEvaluatorsItems(eventId: string | null): {
  items: ResourceIssueItem[];
  isLoading: boolean;
} {
  const query = useListEventFormAssignments({ eventId, limit: 25 });

  const items = useMemo<ResourceIssueItem[]>(() => {
    return (query.data?.data ?? [])
      .map((item) => ({ item, messages: computeFormLinkAttentionMessages(item) }))
      .filter(({ messages }) => messages.length > 0)
      .map(({ item, messages }) => ({
        id: item.assignmentId,
        kind: "form" as const,
        title: item.formTitle,
        issueLabel: `${item.projectName} — ${getAttentionMessageText(messages[0])}`,
        avatarUrl: item.projectAvatarUrl,
        severity: getFormLinkAttentionSeverity(item),
      }));
  }, [query.data]);

  return { items, isLoading: query.isLoading };
}

export default useMissingEvaluatorsItems;
