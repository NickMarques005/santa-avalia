import { ReactNode } from 'react';
import { ProtectedUserRoleRoute } from './ProtectedUserRoleRoute';
import { UserRole } from '@/shared/types/auth/userRole.types';

interface ProtectedRouteWrapperProps {
    children: ReactNode;
    requiredRoles?: UserRole[];
}

const ProtectedUserRoleRouteWrapper = ({ children, requiredRoles }: ProtectedRouteWrapperProps) => {
    return (
        <ProtectedUserRoleRoute requiredRoles={requiredRoles}>
            {children}
        </ProtectedUserRoleRoute>
    );
};

export default ProtectedUserRoleRouteWrapper;