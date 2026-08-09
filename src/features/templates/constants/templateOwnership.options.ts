import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import { FilterOption } from "@/shared/types/components/filter.types";

export interface GetTemplateOwnershipOptionsParams<T> {
  items: T[];
  getAuthorId: (item: T) => string | undefined;
  currentUserId?: string;
}

export function getTemplateOwnershipOptions<T>({
  items,
  getAuthorId,
  currentUserId,
}: GetTemplateOwnershipOptionsParams<T>): FilterOption<TemplateOwnershipFilter>[] {
  const mineCount = currentUserId
    ? items.filter((item) => getAuthorId(item) === currentUserId).length
    : 0;

  return [
    { value: "all", label: "Todos", count: items.length },
    { value: "mine", label: "Meus templates", count: mineCount },
  ];
}