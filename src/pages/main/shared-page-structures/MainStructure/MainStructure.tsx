import { Outlet } from 'react-router-dom';
import { MainPageHeader } from '@/shared/components/header/MainPageHeader';
import { MainPageFooter } from '@/shared/components/footer/MainPageFooter';
import useScrollHandling from '@/shared/hooks/ui/useScrollHandling';
import * as Styled from './MainStructure.styled';
import { useBreakpoint } from '@/shared/hooks/ui/useBreakpoint';
import { MainPageHeaderMobile } from '@/shared/components/header/MainPageHeaderMobile';

const MainStructure = () => {
    useScrollHandling(); // Gerencia o comportamento de scroll na página
    const breakpoint = useBreakpoint(); // Gerencia o tamanho da tela da aplicação

    const isMobileOrTablet = breakpoint === 'xs' || breakpoint === 'sm' || breakpoint === 'md';

    return (
        <Styled.LayoutContainer>
            {isMobileOrTablet ? <MainPageHeaderMobile/> : <MainPageHeader />}
            <Styled.MainContent>
                <Outlet />
            </Styled.MainContent>
            <MainPageFooter/>
        </Styled.LayoutContainer>
    );
};

export default MainStructure;
