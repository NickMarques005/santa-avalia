import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';


const MainRouter = () => {
    return (
        <BrowserRouter>
            <AppRoutes/>
        </BrowserRouter>

    );
}

export default MainRouter;