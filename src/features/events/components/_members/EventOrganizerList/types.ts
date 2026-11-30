import { AppUser } from "@/shared/types/user/user.types";

export interface EventOrganizerListProps {
  organizers: AppUser[];
  onRemove?: (id: string) => void;
  onUnassignAsOrganizer?: (id: string) => void;
  isLoading?: boolean;
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}
