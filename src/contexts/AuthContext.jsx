import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginRequest } from '../api/api';
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('slooze_auth');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('slooze_auth', JSON.stringify(user));
    else localStorage.removeItem('slooze_auth');
  }, [user]);

  const login = async (email, password) => {
    const found = await loginRequest(email, password);
    setUser({ id: found.id, email: found.email, role: found.role, name: found.name });
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
