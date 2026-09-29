import React from "react";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import styles from "./LocationResultsList.module.scss";
import type { LocationResultsListProps } from "./types";

const LocationResultsList: React.FC<LocationResultsListProps> = ({
  results,
  isSearching,
  onSelect,
}) => {
  return (
    <div className={styles.resultsList}>
      {isSearching && <span className={styles.resultsHint}>Buscando...</span>}
      {!isSearching && results.length === 0 && (
        <span className={styles.resultsHint}>Nenhum resultado encontrado.</span>
      )}
      {results.map((result, index) => (
        <React.Fragment key={`${result.lat}-${result.lng}`}>
          {index > 0 && <BaseDivider margin="0" />}
          <button
            type="button"
            className={styles.resultItem}
            onClick={() => onSelect(result.lat, result.lng)}
          >
            {result.label}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

export default LocationResultsList;
