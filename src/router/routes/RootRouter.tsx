import { createBrowserRouter } from 'react-router-dom';
import MainRoutes from './main/MainRoutes';
import AuthRoutes from './auth/AuthRoutes';
import ErrorRoutes from './error/ErrorRoutes';
import AppRoutes from './app/AppRoutes';

export const RootRouter = createBrowserRouter([
    ...MainRoutes,
    ...AuthRoutes,
    ...AppRoutes,
    ...ErrorRoutes,
]);