import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SOLUȚIA: `pt-28` (padding-top)
         Acest padding împinge conținutul în jos cu aprox 112px, 
         lăsând loc pentru Navbar-ul care este 'fixed'.
      */}
      <main className="container mx-auto px-4 pt-28 pb-12">
        {/* Header simplu pentru Admin (Opțional, ca să ai buton de Logout) */}

        {/* Aici se va randa pagina AdminArticles */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          {children}
        </div>
      </main>
    </div>
  );
};
