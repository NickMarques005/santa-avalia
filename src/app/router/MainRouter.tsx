import { RouterProvider } from 'react-router-dom';
import { router } from './routes/RootRouter';
import GlobalProviders from '@/app/contexts/global/GlobalProvider';

const MainRouter = () => {
    return (
        <GlobalProviders>
            <RouterProvider router={router} />
        </GlobalProviders>
    );
}

export default MainRouter;