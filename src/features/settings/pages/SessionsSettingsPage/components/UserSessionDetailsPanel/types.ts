import { SessionViewModel } from "../../types";

export interface UserSessionDetailsPanelProps {
  session: SessionViewModel | null;
  onClose: () => void;
  onRevoke: (session: SessionViewModel) => void;
  disabled?: boolean;
  // false enquanto a confirmação de encerrar está aberta por cima: o ESC/overlay fecham só a confirmação.
  dismissible?: boolean;
}

export interface SessionDetailSection {
  title: string;
  rows: [label: string, value: string][];
  note?: string;
}
