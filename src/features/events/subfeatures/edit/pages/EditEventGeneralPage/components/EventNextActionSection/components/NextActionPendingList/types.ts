import type { NextActionPending } from "../../types";

export interface NextActionPendingListProps {
  title: string | null;
  pendings: NextActionPending[];
  // Quantas pendências aparecem antes do "+ N itens"
  maxVisible?: number;
}
