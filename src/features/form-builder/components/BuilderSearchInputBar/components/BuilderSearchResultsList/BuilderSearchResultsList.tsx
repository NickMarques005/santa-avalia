import React, { useState } from "react";
import BuilderSearchResultItem from "../BuilderSearchResultItem";
import styles from "./BuilderSearchResultsList.module.scss";
import { BuilderSearchResultsListProps } from "./types";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import clsx from "clsx";
import { LuChevronDown, LuChevronUp, LuX } from "react-icons/lu";

const BuilderSearchResultsList: React.FC<BuilderSearchResultsListProps> = ({
  results,
  onSelectResult,
  onClose,
  currentResultId,
}) => {
  // Estado local que controla se a lista está "minimizada" ou não
  const [isWrapped, setIsWrapped] = useState(false);
  if (!results || results.length === 0) return null;
  return (
    <div className={styles.resultsContainer}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <span className={styles.resultsCount}>
            {results.length} {results.length === 1 ? "resultado" : "resultados"}
          </span>
        </div>

        {/* Container com ações do header */}
        <div className={styles.headerActions}>
          {/* Botão de wrap / unwrap da lista */}
          <IconToggleButton
            icon={isWrapped ? LuChevronDown : LuChevronUp}
            iconSize={16}
            ariaLabel={
              isWrapped
                ? "Expandir lista de resultados"
                : "Minimizar lista de resultados"
            }
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              setIsWrapped((v) => !v);
            }}
            variant="outline"
            scheme="neutral"
            size="sm"
            radius="circle"
          />

          {/* Botão fechar */}
          <IconToggleButton
            icon={LuX}
            iconSize={16}
            ariaLabel="Fechar lista de resultados"
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              onClose?.();
            }}
            variant="outline"
            scheme="neutral"
            size="sm"
            radius="circle"
            className={styles.closeBtn}
          />
        </div>
      </div>

      {/* Lista com transição CSS simples */}
      {!isWrapped && (
        <div
          className={clsx(styles.resultsList, {
            [styles.wrapped]: isWrapped,
          })}
        >
          {results.map((result) => (
            <BuilderSearchResultItem
              key={`${result.type}-${result.id}`}
              result={result}
              onClick={onSelectResult}
              isActive={currentResultId === result.id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BuilderSearchResultsList;
