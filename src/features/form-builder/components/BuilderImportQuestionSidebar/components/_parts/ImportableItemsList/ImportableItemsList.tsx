import React from "react";
import styles from "./ImportableItemsList.module.scss";
import { ImportableItemsListProps } from "./types";
import SectionImportableItem from "../items/SectionImportableItem";
import ContentImportableItem from "../items/ContentImportableItem";

const ImportableItemsList: React.FC<ImportableItemsListProps> = ({
  items,
  onToggleItem,
  onSelectAllFromSection,
  isSelected,
}) => {
  return (
    <div className={styles.itemsList}>
      {items.map((item) => {
        if (item.type === "section") {
          return (
            <SectionImportableItem
              key={item.id}
              item={item}
              isSelected={isSelected(item.id)}
              onToggle={() => onToggleItem(item.id)}
              onSelectAllFromSection={onSelectAllFromSection}
            />
          );
        }

        return (
          <ContentImportableItem
            key={item.id}
            item={item}
            isSelected={isSelected(item.id)}
            onToggle={() => onToggleItem(item.id)}
          />
        );
      })}
    </div>
  );
};

export default ImportableItemsList;
