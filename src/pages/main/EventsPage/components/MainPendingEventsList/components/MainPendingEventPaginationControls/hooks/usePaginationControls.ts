import { usePaginationControlsParams } from "../types";

export const usePaginationControls = ({
    currentPage,
    onPageChange,
    totalPages
}: usePaginationControlsParams) => {

    const handlePrev = () => {
        if (currentPage > 1) onPageChange(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) onPageChange(currentPage + 1);
    };

    return {
        handlePrev,
        handleNext
    }
}