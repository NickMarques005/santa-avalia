import { BaseIcon } from '@/shared-components/icon/BaseIcon';
import * as Styled from './MainPendingEventPaginationControls.styled';
import { MainPaginationControlsProps } from './types';
import { usePaginationControls } from './hooks/usePaginationControls';

const MainPendingEventPaginationControls = ({
    currentPage,
    totalPages,
    onPageChange,
}: MainPaginationControlsProps) => {
    
    const { handleNext, handlePrev } = usePaginationControls({ 
        currentPage, totalPages, onPageChange 
    });

    const renderPageButtons = () => {
        const buttons = [];
        const startPage = Math.max(1, currentPage - 1);
        const endPage = Math.min(totalPages, startPage + 2);

        for (let i = startPage; i <= endPage; i++) {
            buttons.push(
                <Styled.PageButton
                    key={i}
                    $active={i === currentPage}
                    onClick={() => onPageChange(i)}
                >
                    {i}
                </Styled.PageButton>
            );
        }

        return buttons;
    };

    return (
        <Styled.PaginationContainer>
            <Styled.NavButton onClick={handlePrev} disabled={currentPage === 1}>
                <BaseIcon name="FaAngleLeft" size={14} />
            </Styled.NavButton>

            {renderPageButtons()}

            <Styled.NavButton onClick={handleNext} disabled={currentPage === totalPages}>
                <BaseIcon name="FaAngleRight" size={14} />
            </Styled.NavButton>
        </Styled.PaginationContainer>
    );
};

export default MainPendingEventPaginationControls;