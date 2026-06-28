import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('tt_token'));
  const [loading, setLoading] = useState(true); // true while verifying stored token

  // on mount: verify the stored token is still valid
  useEffect(() => {
    const storedToken = localStorage.getItem('tt_token');
    if (!storedToken) {
      setLoading(false);
      return;
    }
    authService
      .getMe(storedToken)
      .then(({ data }) => {
        setUser(data.user);
        setToken(storedToken);
      })
      .catch(() => {
        // token expired or invalid — clear it
        localStorage.removeItem('tt_token');
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (credentials) => {
    const { data } = await authService.login(credentials);
    localStorage.setItem('tt_token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const register = async (formData) => {
    const { data } = await authService.register(formData);
    localStorage.setItem('tt_token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('tt_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};

export default AuthContext;
