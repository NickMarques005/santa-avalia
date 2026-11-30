import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface SignaturePanelProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (signatureDataURL: string) => void;
    initialSignature?: string;
    themeColor?: FormThemeColor;
}