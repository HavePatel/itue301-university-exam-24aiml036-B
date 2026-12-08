import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { token, role } = useAuth();

  if (!token) {
    return <Navigate to="/" replace />; // Redirect to login if no token
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/my-parcels" replace />;
  }

  return children;
};

export { ProtectedRoute };
