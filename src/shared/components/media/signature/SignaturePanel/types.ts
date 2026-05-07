export interface SignaturePanelProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (signatureDataURL: string) => void;
    initialSignature?: string;
    themeColor?: string;
}