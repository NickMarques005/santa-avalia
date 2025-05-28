import { ReactNode } from 'react';
import { ProtectedUserRoute } from '../protected/ProtectedUserRoute';
import { UserRole } from '@/types/auth/UserRoleTypes';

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