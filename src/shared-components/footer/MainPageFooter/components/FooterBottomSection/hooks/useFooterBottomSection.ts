import { useMemo } from "react";

export function useFooterBottomSection() {
  const year = useMemo(() => new Date().getFullYear(), []);
  return { year };
}