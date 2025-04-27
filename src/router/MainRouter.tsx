import { BrowserRouter } from 'react-router-dom';
import RootRoutes from './routes/RootRoutes';

const MainRouter = () => {
    return (
        <BrowserRouter>
            <RootRoutes/>
        </BrowserRouter>

    );
}

export default MainRouter;