import { RouterProvider } from 'react-router-dom';
import MainProvider from '@/providers/MainProvider';
import NavigationProgressBar from '@/shared-components/progress-bar/NavigationProgressBar';
import { useRootRouter } from './routes/RootRouter';

const MainRouter = () => {
    const RootRouter = useRootRouter();

    return (
        <MainProvider>
            <NavigationProgressBar />
            <RouterProvider router={RootRouter}/>
        </MainProvider>
    );
}

export default MainRouter;