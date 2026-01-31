import { createContext, useContext, useState, ReactNode } from 'react';

export interface AuthContextType {
  isLoggedIn: boolean;
  role: 'admin' | 'user' | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState<'admin' | 'user' | null>(null);

  const login = (email: string, password: string): boolean => {
    // Demo credentials
    if (email === 'admin@nextinvest.com' && password === 'demo123456') {
      setIsLoggedIn(true);
      setRole('admin');
      return true;
    }
    // Regular user login
    if (email && password) {
      setIsLoggedIn(true);
      setRole('user');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
