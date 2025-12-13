import React, { createContext, useContext, useState, useEffect } from "react";
import { loginAPI, removeToken, getToken } from "@/lib/api";

interface AuthContextType {
  isAuthenticated: boolean;
  user: { email: string; name: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean; // <--- Adăugăm și asta în tip
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(
    null
  );

  // 1. ADĂUGĂM STAREA DE LOADING (implicit true)
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedUser = localStorage.getItem("admin_user");
        const token = getToken();

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error("Auth restoration error", error);
        // Opțional: curăță datele dacă sunt corupte
        localStorage.removeItem("admin_user");
        removeToken();
      } finally {
        // 2. INDIFERENT DE REZULTAT, TERMINĂM ÎNCĂRCAREA
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await loginAPI(email, password);

      if (response.access_token) {
        const userData = { email, name: "Administrator" };
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem("admin_user", JSON.stringify(userData));
        return true;
      }

      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("admin_user");
    removeToken();
  };

  // 3. BLOCĂM RANDAREA PÂNĂ SE TERMINĂ VERIFICAREA
  // Dacă încărcăm, nu afișăm copiii (deci nici ProtectedRoute nu apucă să ruleze)
  if (isLoading) {
    return null; // Sau poți returna un <div>Loading...</div>
  }

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, login, logout, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
