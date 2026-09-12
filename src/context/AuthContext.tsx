import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { useToast } from './ToastContext';

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, name: string) => void;
  logout: () => void;
  signup: (email: string, name: string) => void;
  authPromptMessage: string | null;
  showAuthPrompt: (msg: string) => void;
  hideAuthPrompt: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const { addToast } = useToast();

  const login = (email: string, name: string) => {
    // Mock login implementation
    setUser({ email, name });
  };

  const logout = () => {
    setUser(null);
  };

  const signup = (email: string, name: string) => {
    // Mock signup implementation
    setUser({ email, name });
  };

  const showAuthPrompt = (msg: string) => {
    addToast(msg, 'info');
  };

  const hideAuthPrompt = () => {
    // No-op for toast
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, authPromptMessage: null, showAuthPrompt, hideAuthPrompt }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
