import { ReactNode } from 'react';
import { ProtectedUserRoute } from './ProtectedUserRoute';
import { UserRole } from '@shared/types/auth/userRole';

interface ProtectedRouteWrapperProps {
    children: ReactNode;
    requiredRoles?: UserRole[];
}

const ProtectedUserRouteWrapper = ({ children, requiredRoles }: ProtectedRouteWrapperProps) => {
    return (
        <ProtectedUserRoute requiredRoles={requiredRoles}>
            {children}
        </ProtectedUserRoute>
    );
};

export default ProtectedUserRouteWrapper;