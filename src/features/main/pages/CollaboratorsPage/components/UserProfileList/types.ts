import { AppUser } from "@/shared/types/user/user.types";
import { UserProfileActions } from "../../types";

export interface UserProfileListProps {
  users?: AppUser[];
  loading?: boolean;
  isEmpty?: boolean;
  variant?: "default" | "compact";
  skeletonLoadingItems?: number;
  actions: UserProfileActions;
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  virtualize?: boolean;
  height?: number; // px
  itemHeight?: number; // px
  searchInput?: string;
}
