import React, { createContext, useContext, useState, useEffect } from "react";
import { loginAPI, removeToken, getToken } from "@/lib/api";

interface AuthContextType {
  isAuthenticated: boolean;
  user: { email: string; name: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const restoreAuth = async () => {
      try {
        const storedUser = localStorage.getItem("admin_user");
        const token = getToken();

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error("Auth restore error", err);
        localStorage.removeItem("admin_user");
        removeToken();
      } finally {
        setIsLoading(false);
      }
    };
    restoreAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await loginAPI(email, password);
      if (res.access_token) {
        const userData = { email, name: "Administrator" };
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem("admin_user", JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (err) {
      console.error("Login error", err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("admin_user");
    removeToken();
  };

  if (isLoading) return null; // blochează renderul până se verifică tokenul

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
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
