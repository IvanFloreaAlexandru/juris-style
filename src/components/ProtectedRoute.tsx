import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

// Definim tipul pentru props (copiii componentei)
interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  // 1. Folosim hook-ul tău useAuth
  const { isAuthenticated } = useAuth();

  // 2. Verificăm dacă utilizatorul NU este autentificat
  if (!isAuthenticated) {
    // Dacă nu e logat, îl trimitem la pagina de Login
    // "replace" șterge istoricul, ca să nu poată da "Back" în admin
    return <Navigate to="/login" replace />;
  }

  // 3. Dacă este autentificat, afișăm conținutul protejat (AdminLayout)
  return <>{children}</>;
};
