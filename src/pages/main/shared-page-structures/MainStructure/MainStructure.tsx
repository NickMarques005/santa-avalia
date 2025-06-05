import { Outlet } from 'react-router-dom';
import { MainPageHeader } from '@/shared-components/header/MainPageHeader';
import { MainPageFooter } from '@/shared-components/footer/MainPageFooter';
import useScrollHandling from '@/hooks/ui/useScrollHandling';
import * as Styled from './MainStructure.styled';

const MainStructure = () => {
    useScrollHandling(); // Gerencia o comportamento de scroll na página

    return (
        <Styled.LayoutContainer>
            <MainPageHeader />
            <Styled.MainContent>
                <Outlet />
            </Styled.MainContent>
            <MainPageFooter />
        </Styled.LayoutContainer>
    );
};

export default MainStructure;
