export interface FormSelectionHeaderProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    onClose: () => void;
    closeDisabled: boolean;

}