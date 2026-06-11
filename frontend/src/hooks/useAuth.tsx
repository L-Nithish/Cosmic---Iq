import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

interface AuthUser {
  userId: string;
  email: string;
  role: string;
  employeeId?: string;
  firstName: string;
  lastName: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if token exists in localStorage on startup
    const token = localStorage.getItem('accessToken');
    const email = localStorage.getItem('email');
    const role = localStorage.getItem('role');
    const userId = localStorage.getItem('userId');
    const employeeId = localStorage.getItem('employeeId');
    const firstName = localStorage.getItem('firstName');
    const lastName = localStorage.getItem('lastName');

    if (token && email && role && userId) {
      setUser({
        userId,
        email,
        role,
        employeeId: employeeId || undefined,
        firstName: firstName || 'User',
        lastName: lastName || '',
      });
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, refreshToken, userId, role, employeeId, firstName, lastName } = response.data;
      
      localStorage.setItem('accessToken', token);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('email', email);
      localStorage.setItem('role', role);
      localStorage.setItem('userId', userId);
      if (employeeId) localStorage.setItem('employeeId', employeeId);
      localStorage.setItem('firstName', firstName);
      localStorage.setItem('lastName', lastName);

      setUser({
        userId,
        email,
        role,
        employeeId: employeeId || undefined,
        firstName,
        lastName,
      });
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed. Please verify credentials.');
    }
  };

  const register = async (data: any) => {
    try {
      await api.post('/auth/register', data);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Registration failed.');
    }
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    window.location.hash = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
