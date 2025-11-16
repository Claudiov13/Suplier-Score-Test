
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { User } from '../types';

// MOCK USER DATA
const MOCK_USERS: { [key: string]: User } = {
    'user@example.com': {
        id: '1',
        name: 'Empresa Exemplo',
        email: 'user@example.com',
        is_admin: false,
        has_free_report: false,
        subscription: 'none',
    },
    'admin@example.com': {
        id: '2',
        name: 'Admin',
        email: 'admin@example.com',
        is_admin: true,
        has_free_report: true, // Admin can do everything
        subscription: 'basic',
        reports_left_this_month: 999,
    },
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string) => Promise<void>;
  updateUser: (updatedUser: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('esg-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('esg-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string) => {
    // Simulate API call
    return new Promise<void>((resolve, reject) => {
        setTimeout(() => {
            const foundUser = MOCK_USERS[email.toLowerCase()];
            if(foundUser) {
                localStorage.setItem('esg-user', JSON.stringify(foundUser));
                setUser(foundUser);
                resolve();
            } else {
                reject(new Error("Usuário não encontrado."));
            }
        }, 500);
    });
  };

  const register = async (name: string, email: string) => {
     return new Promise<void>((resolve, reject) => {
        setTimeout(() => {
            if (MOCK_USERS[email.toLowerCase()]) {
                reject(new Error("Email já cadastrado."));
                return;
            }
            const newUser: User = {
                id: String(Date.now()),
                name,
                email,
                is_admin: false,
                has_free_report: false,
                subscription: 'none',
            };
            MOCK_USERS[email.toLowerCase()] = newUser; // Add to mock DB
            localStorage.setItem('esg-user', JSON.stringify(newUser));
            setUser(newUser);
            resolve();
        }, 500);
     });
  };

  const logout = () => {
    localStorage.removeItem('esg-user');
    setUser(null);
  };
  
  const updateUser = useCallback((updatedUserData: Partial<User>) => {
    setUser(currentUser => {
        if (!currentUser) return null;
        const newUser = { ...currentUser, ...updatedUserData };
        localStorage.setItem('esg-user', JSON.stringify(newUser));
        return newUser;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, updateUser }}>
      {!loading && children}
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
