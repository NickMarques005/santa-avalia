import React from "react";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import styles from "./LatestFormGrid.module.scss";
import { LatestFormGridProps } from "./types";
import { Form } from "@/shared/types/features/form/form.types";
import DefaultFormGridCard from "@/shared/components/display/card/form/DefaultFormGridCard";
import InitialFormBuilderFallback from "../InitialFormBuilderFallback";

const LatestFormGrid: React.FC<LatestFormGridProps> = ({
  forms,
  filterType,
  isLoading = false,
  onSelectForm,
}) => {
  return (
    <div className={styles.formsContent}>
      <VirtualizedGrid<Form>
        items={forms}
        renderCard={(form) => (
          <DefaultFormGridCard
            key={form.id}
            form={form}
            onClick={() => onSelectForm?.(form)}
            onToggleMenu={() => console.log("Menu", form.id)}
          />
        )}
        minCardWidth={320}
        gap={16}
        rowHeight={404}
        initialLoading={isLoading}
        isEmpty={forms.length === 0}
        emptyComponent={<InitialFormBuilderFallback filterType={filterType} />}
        className={styles.formsGrid}
        containerStyle={{ width: "100%" }}
        overscan={2}
      />
    </div>
  );
};

export default LatestFormGrid;