import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function RouteProtegee({ roles }: { roles?: number[] }) {
  const { utilisateur } = useAuth();
  if (!utilisateur) return <Navigate to="/connexion" replace />;
  if (roles && !roles.includes(utilisateur.idRole)) return <Navigate to="/" replace />;

  // Afficher la page demandée si l'utilisateur est authentifié et a le role requis
  return <Outlet />;
}