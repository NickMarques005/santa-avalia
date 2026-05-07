import styles from "./ResourceGroup.module.scss";
import { ResourceGroupItem, ResourceGroupProps } from "./types";
import { FaPlus } from "react-icons/fa6";
function ResourceGroup<T extends ResourceGroupItem>({
  items,
  total,
  maxVisible = 5,
  renderItem,
  onViewAll,
  emptyLabel = "Nenhum item",
  className = ""
}: ResourceGroupProps<T>) {
  const hasItems = items && items.length > 0;
  const visibleItems = hasItems ? items.slice(0, maxVisible) : [];
  const remainingCount = Math.max(0, total - maxVisible);
  const hasMore = remainingCount > 0;
  if (!hasItems) {
    return <div className={`${styles.resourceGroup} ${className}`}>
        <div className={styles.emptyState}>
          <span className={styles.emptyLabel}>{emptyLabel}</span>
        </div>
      </div>;
  }
  return <div className={`${styles.resourceGroup} ${className}`}>
      <div className={styles.itemsContainer}>
        {visibleItems.map((item, index) => <div key={item.id} className={styles.resourceItemWrapper}>
            {renderItem(item, index)}
          </div>)}

        {hasMore && <button className={styles.moreButton} onClick={onViewAll} aria-label={`Ver mais ${remainingCount} ${remainingCount === 1 ? "item" : "itens"}`}>
            <div className={styles.moreContent}>
              <FaPlus size={14} color="#666" />
              <span className={styles.moreCount}>{remainingCount}</span>
            </div>
          </button>}
      </div>
    </div>;
}
export default ResourceGroup;