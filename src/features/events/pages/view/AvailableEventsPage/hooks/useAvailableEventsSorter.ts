import { useState } from "react";
import type { AvailableEventSorterValue } from "../constants/availableEventsSorter.options";

export function useAvailableEventsSorter() {
  const [selectedSorter, setSelectedSorter] =
    useState<AvailableEventSorterValue>("dateDesc");

  return { selectedSorter, setSelectedSorter };
}
