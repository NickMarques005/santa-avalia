import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface SignaturePanelProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (signatureDataURL: string) => void;
    initialSignature?: string;
    themeColor?: FormThemeColor;
}