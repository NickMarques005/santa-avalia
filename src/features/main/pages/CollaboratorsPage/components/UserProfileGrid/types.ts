import { AppUser } from "@/shared/types/user/user.types";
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
