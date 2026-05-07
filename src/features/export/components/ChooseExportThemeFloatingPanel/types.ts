import { XlsxThemeId } from "@/shared/lib/export/types";

export interface ChooseExportThemeFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (theme: XlsxThemeId) => void;
  isExporting?: boolean;
  initialTheme?: XlsxThemeId;
}