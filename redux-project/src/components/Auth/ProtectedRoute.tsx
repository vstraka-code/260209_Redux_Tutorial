import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../state/hooks";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: (UserRole)[];
}

const ProtectedRoute = ({ children, allowedRoles}: ProtectedRouteProps) => {
    const sliceData = useAppSelector((state) => state.authData)

    if (!sliceData.user || !allowedRoles.includes(sliceData.user.role)) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>
}

export default ProtectedRoute;