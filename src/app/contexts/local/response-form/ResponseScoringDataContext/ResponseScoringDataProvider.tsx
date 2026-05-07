import React, { useMemo } from "react";
import { ResponseScoringDataContext } from "./ResponseScoringDataContext";
import { ResponseScoringDataProviderProps } from "./types";
import { useAppFormScoringData } from "@/shared/hooks/app-form/useAppFormScoringData";

export const ResponseScoringDataProvider: React.FC<ResponseScoringDataProviderProps> = ({
  initialScoringData,
  children,
}) => {
  const { scoringData, updateScoringData, clearScoringData } =
    useAppFormScoringData({ initialScoringData });

    console.log(scoringData);

  const value = useMemo(
    () => ({ scoringData, updateScoringData, clearScoringData }),
    [scoringData, updateScoringData, clearScoringData]
  );

  return (
    <ResponseScoringDataContext.Provider value={value}>
      {children}
    </ResponseScoringDataContext.Provider>
  );
};

ResponseScoringDataProvider.displayName = "ResponseScoringDataProvider";