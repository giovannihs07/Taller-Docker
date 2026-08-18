import { createContext, useCallback, useMemo, useState } from 'react';
import { authService } from '../api/authService';
import { storage } from '../utils/storage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.getUser());
  const [token, setToken] = useState(() => storage.getToken());

  const isAuthenticated = Boolean(token && user);

  const login = useCallback(async (credentials) => {
    const response = await authService.login(credentials);
    const sessionUser = { id: response.id, userName: response.userName };

    storage.setToken(response.token);
    storage.setUser(sessionUser);
    setToken(response.token);
    setUser(sessionUser);

    return sessionUser;
  }, []);

  const logout = useCallback(() => {
    storage.clear();
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, token, isAuthenticated, login, logout }),
    [user, token, isAuthenticated, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
