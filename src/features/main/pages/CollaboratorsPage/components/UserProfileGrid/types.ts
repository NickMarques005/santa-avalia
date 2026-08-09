import { AppUser } from "@/features/user/types/user.types";
import { UserProfileActions } from "../../types";

export interface UserProfileGridProps {
  users?: AppUser[];
  loading?: boolean;
  actions: UserProfileActions;
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  virtualize?: boolean;
  columnWidth?: number;
  searchInput?: string;
}
