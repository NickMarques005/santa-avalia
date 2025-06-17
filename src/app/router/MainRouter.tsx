import { RouterProvider } from 'react-router-dom';
import { useRootRouter } from './routes/RootRouter';
import NavigationProgressBar from '@/shared/components/progress-bar/NavigationProgressBar';
import MainProvider from '@/app/providers/MainProvider';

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