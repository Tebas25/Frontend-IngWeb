import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import Cookies from "js-cookie"; 
import axios from "axios";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  axios.defaults.withCredentials = true;

  useEffect(() => {    
    const checkSession = async () => {
        try {
            const token = Cookies.get("access_token");
            if (token) {
                setIsAuthenticated(true);
            }
        } catch (error) {
            setIsAuthenticated(false);
        } finally {
            setLoading(false);
        }
    };
    
    checkSession();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const url = `${import.meta.env.VITE_API_BASE_URL}/login/read-user`;

      const response = await axios.post(url, 
        { email, password }, 
        { withCredentials: true } 
      );

      if (response.status === 200) {
        if (response.data.username) {
            localStorage.setItem("user", JSON.stringify({ username: response.data.username }));
        }

        setIsAuthenticated(true);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error("Error al iniciar sesión", error);
      setIsAuthenticated(false);
      return false;
    }
  };

  const logout = () => {    
    console.log("Borrar cookies")
    
    Cookies.remove("access_token");
    // localStorage.removeItem("user");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de un AuthProvider");
  return context;
};