import { RouterProvider } from 'react-router-dom';
import { RootRouter } from './routes/RootRouter';
import MainProvider from '@/providers/MainProvider';
import NavigationProgressBar from '@/shared-components/progress-bar/NavigationProgressBar';

const MainRouter = () => {
    return (
        <MainProvider>
                <NavigationProgressBar />
                <RouterProvider router={RootRouter} />
        </MainProvider>
    );
}

export default MainRouter;