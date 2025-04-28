import { BrowserRouter } from 'react-router-dom';
import RootRoutes from './routes/RootRoutes';
import MainProvider from '@/providers/MainProvider';

const MainRouter = () => {
    return (
        <MainProvider>
            <BrowserRouter>
                <RootRoutes />
            </BrowserRouter>
        </MainProvider>
    );
}

export default MainRouter;