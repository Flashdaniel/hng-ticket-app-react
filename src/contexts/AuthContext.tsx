import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}

interface User {
  id: string;
  name: string;
  email: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("ticketapp_session");
    if (token) {
      try {
        const userData = JSON.parse(atob(token.split(".")[1]));
        if (userData.exp > Date.now() / 1000) {
          setIsAuthenticated(true);
          setUser(userData.user);
        } else {
          localStorage.removeItem("ticketapp_session");
        }
      } catch (error) {
        localStorage.removeItem("ticketapp_session");
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Simulated API call
    if (email && password) {
      const mockUser = {
        id: "1",
        name: "Test User",
        email,
      };

      const token = createMockToken(mockUser);
      localStorage.setItem("ticketapp_session", token);
      setIsAuthenticated(true);
      setUser(mockUser);
      navigate("/dashboard");
    } else {
      throw new Error("Invalid credentials");
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    // Simulated API call
    if (email && password && name) {
      const mockUser = {
        id: "1",
        name,
        email,
      };

      const token = createMockToken(mockUser);
      localStorage.setItem("ticketapp_session", token);
      setIsAuthenticated(true);
      setUser(mockUser);
      navigate("/dashboard");
    } else {
      throw new Error("Invalid signup data");
    }
  };

  const logout = () => {
    localStorage.removeItem("ticketapp_session");
    setIsAuthenticated(false);
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

function createMockToken(user: User): string {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      user,
      exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24 hours from now
    })
  );
  const signature = btoa("mock-signature");

  return `${header}.${payload}.${signature}`;
}
