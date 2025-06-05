export interface MainPaginationControlsProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

export interface usePaginationControlsParams {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}