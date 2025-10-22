import { RouterProvider } from 'react-router-dom';
import { useRootRouter } from './routes/RootRouter';
import GlobalProviders from '@/app/contexts/global/GlobalProvider';

const MainRouter = () => {
    const RootRouter = useRootRouter();

    return (
        <GlobalProviders>
            <RouterProvider router={RootRouter}/>
        </GlobalProviders>
    );
}

export default MainRouter;