import { RouterProvider } from 'react-router-dom';
import MainProvider from '@/app/providers/MainProvider';
import { useRootRouter } from './routes/RootRouter';
import { NavigationProgressBar } from '@/shared/components/progress-bar/NavigationProgressBar';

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