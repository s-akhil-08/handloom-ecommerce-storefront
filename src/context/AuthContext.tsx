import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useToast } from './ToastContext';
import { fetchApi } from '../api';

interface User {
  name: string;
  email: string;
  mobile?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, name: string) => void;
  logout: () => void;
  signup: (email: string, name: string) => void;
  updateUser: (updates: Partial<User>) => void;
  authPromptMessage: string | null;
  showAuthPrompt: (msg: string) => void;
  hideAuthPrompt: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    const fetchMe = async () => {
      const token = localStorage.getItem('access');
      if (token) {
        try {
          const data = await fetchApi('/api/auth/me/');
          setUser({ 
            email: data.email, 
            name: data.name || data.first_name || data.email,
            mobile: data.mobile
          });
        } catch (e) {
          localStorage.removeItem('access');
          localStorage.removeItem('refresh');
        }
      }
      setIsLoading(false);
    };
    fetchMe();
  }, []);

  const login = async (email: string, name: string) => {
    setUser({ email, name });
  };

  const logout = async () => {
    try {
      const refresh = localStorage.getItem('refresh');
      if (refresh) {
        await fetchApi('/api/auth/logout/', {
          method: 'POST',
          body: JSON.stringify({ refresh })
        });
      }
    } catch (e) {
      console.error('Logout API failed', e);
    } finally {
      setUser(null);
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
    }
  };

  const signup = (email: string, name: string) => {
    setUser({ email, name });
  };

  const updateUser = (updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  const showAuthPrompt = (msg: string) => {
    addToast(msg, 'info');
  };

  const hideAuthPrompt = () => {};

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, signup, updateUser, authPromptMessage: null, showAuthPrompt, hideAuthPrompt }}>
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

